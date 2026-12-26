import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium, webkit } from "playwright";

// Run against the same root URL as the npm preview. Never send a message or follow an external link.
const port = Number(process.env.PORTFOLIO_PORT ?? 4173);
assert(Number.isInteger(port) && port > 0 && port <= 65535);
const root = "http://127.0.0.1:" + port + "/";
const sections = ["home", "projects", "experience", "about", "skills", "education", "contact"];
const engine = process.argv.includes("--webkit") ? webkit : chromium;
const browser = await engine.launch();
const errors = [];
let deliveries = 0;

async function newPage(width, height) {
  const phone = width < 600;
  const page = await browser.newPage({
    viewport: { width, height }, isMobile: phone, hasTouch: phone, reducedMotion: "reduce",
    colorScheme: "light", serviceWorkers: "block",
  });
  page.setDefaultTimeout(5000);
  page.on("pageerror", err => errors.push(err.message));
  await page.route("**/*", route => {
    const req = route.request();
    if (req.method() === "GET" && req.url().startsWith(root)) return route.continue();
    if (req.url().startsWith("https://formspree.io/f/") && req.method() === "POST") {
      deliveries++;
      return route.fulfill({ status: deliveries === 1 ? 503 : 200, json: {}, headers: { "Access-Control-Allow-Origin": "*" } });
    }
    errors.push("Unexpected external request");
    return route.abort();
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async text => { window.mockCopy = text; } } });
  });
  await page.goto(root);
  await page.waitForSelector(".intro");
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function layout(page) {
  const width = page.viewportSize().width;
  const issues = await page.evaluate(() => {
    const problems = [];
    if (document.documentElement.scrollWidth > innerWidth) problems.push("page overflow");
    for (const el of document.querySelectorAll("button, a, input, textarea, select, dialog, h1, h2, article")) {
      const rect = el.getBoundingClientRect();
      if (rect.width < 2) continue;
      if (rect.left < -1 || rect.right > innerWidth + 1) problems.push(el.tagName + " beyond viewport");
      if (el.matches("a,button,select,input:not([type=checkbox])") && rect.height < 43.9) {
        problems.push(el.tagName + " " + el.className + " too short");
      }
    }
    return problems;
  });
  assert.deepEqual(issues, [], "Layout at " + width + "px: " + issues.join(", "));
}

async function checkCopy(page, scope) {
  const copy = await page.locator(scope).evaluate(el => [
    el.innerText,
    ...[...el.querySelectorAll("[aria-label],[title],[alt],[placeholder]")].flatMap(node =>
      ["aria-label", "title", "alt", "placeholder"].map(name => node.getAttribute(name))),
  ].join("\n"));
  assert.doesNotMatch(copy, /\b(?:we|our|ours|us)\b|\u2014|Omar Khattab Portfolio|Email Omar|Omar Khattab home/i);
}

async function navigation(page) {
  assert.equal(await page.locator("#name-heading").innerText(), "Omar Khattab.");
  assert.equal(await page.locator("#home .role").innerText(), "Transit Systems Integrator");
  assert.equal(await page.locator("#home .employer").textContent(), "OC Transpo");
  assert.doesNotMatch(await page.locator("#home").innerText(), /November 30|2026|·/);
  assert.equal(await page.locator("#experience .dates").first().innerText(), "November 30, 2026 – Present");
  for (const section of ["#contact", "footer"]) {
    const link = page.locator(section).getByRole("link", { name: "Email me", exact: true });
    assert(await link.isVisible());
  }
  const mobile = page.viewportSize().width < 960;
  for (const id of [...sections.slice(1), "home"]) {
    if (mobile) await page.locator(".open").click();
    await page.locator((mobile ? "dialog nav" : ".wide-nav") + ' a[href="#' + id + '"]').click();
    await page.waitForURL(root + "#" + id);
    await page.waitForFunction(id => document.activeElement.id === id, id);
    await page.waitForFunction(id => document.querySelector('.wide-nav [aria-current]')?.hash === "#" + id, id);
    const y = (await page.locator("#" + id).boundingBox()).y;
    assert(y >= (await page.locator("header").boundingBox()).height - 2, id + " occluded");
    await layout(page);
  }
  for (const id of sections) {
    await page.goto(root + "#" + id);
    await page.reload();
    await page.waitForSelector(".intro");
    await page.waitForFunction(id => document.activeElement.id === id, id);
  }
  await page.locator('footer nav a[href="#projects"]').click();
  await page.waitForURL(root + "#projects");
}

async function catalogue(page) {
  const mobile = page.viewportSize().width < 960;
  const articles = page.locator("#projects article a");
  const choose = async name => {
    if (mobile) await page.locator(".mobile-filter select").selectOption(name);
    else await page.locator(".filters button").filter({ hasText: name }).click();
  };
  for (const [name, count] of [["Transit",4],["Business Apps",5],["AI & Data",4],["Web & Mobile",2],["Coursework & Tools",7],["All",22],["Featured",3]]) {
    await choose(name);
    assert.equal(await articles.count(), count);
    await layout(page);
  }
  await page.locator("input[type=search]").fill("portfolio");
  await page.waitForSelector(".empty");
  assert.equal(await articles.count(), 0);
  await page.locator("input[type=search]").fill("papa typescript");
  assert.equal(await articles.count(), 1);
  const only = articles.first();
  await only.focus();
  await page.keyboard.press("Enter");
  await page.waitForURL(root + "#projects/gtfs-viewer");
  await page.waitForSelector("dialog .close:focus");
  await page.keyboard.press("Shift+Tab");
  assert.equal((await page.locator("dialog :focus").innerText()).trim(), "Copy link");
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => window.mockCopy), page.url());
  await page.keyboard.press("Tab");
  await page.waitForSelector("dialog .close:focus");
  await page.keyboard.press("Escape");
  await page.waitForSelector("article a:focus");
  assert.equal(await articles.count(), 1);
  await page.locator("input[type=search]").fill("empty-synthetic-xyz");
  await page.waitForSelector(".empty");
  assert.equal(await articles.count(), 0);
  assert(await page.locator("input[type=search]").evaluate(el => el === document.activeElement));
  await page.locator(".result-line button").click();
  await page.locator(".browse button").click();
  await page.waitForSelector("#project-index a:focus");
  assert.equal(await articles.count(), 22);
  assert.equal(await page.locator('a[href="#projects/omar-khattab-portfolio"]').count(), 0);
  await checkCopy(page, "body");
  const hrefs = new Set();
  for (const anchor of await articles.all()) {
    await anchor.scrollIntoViewIfNeeded();
    const top = await page.evaluate(() => scrollY);
    await anchor.click();
    await page.waitForSelector("dialog[open]");
    await layout(page);
    await checkCopy(page, "dialog");
    assert.equal(await page.locator("#study-title").innerText(), await anchor.locator("h3").innerText());
    for (const link of await page.locator("dialog a").all()) {
      const url = await link.getAttribute("href");
      assert(url.startsWith("https://"));
      assert.equal(await link.getAttribute("rel"),"noopener noreferrer");
      hrefs.add(url);
    }
    await page.locator("dialog .close").click();
    await page.waitForSelector("article a:focus");
    assert.equal(await anchor.evaluate(el => document.activeElement === el), true);
    assert(Math.abs(top - await page.evaluate(() => scrollY)) < 3, "Did not return to opener");
  }
  assert.equal(hrefs.size, 24);
  assert(![...hrefs].some(url => /omar-khattab-portfolio|omarkhattab\.ca/i.test(url)));
  await articles.last().click();
  await page.goBack();
  await page.waitForSelector("article a:focus");
  await page.goForward();
  await page.waitForSelector("dialog[open]");
  await page.reload();
  await page.waitForSelector("dialog[open]");
  await page.locator("dialog .close").click();
  await page.waitForURL(root + "#projects");
  await page.goto(root + "#projects/omar-khattab-portfolio");
  await page.waitForURL(root + "#projects");
  await page.waitForSelector("#projects:focus");
  assert.equal(await page.locator("dialog[open]").count(), 0);
  await page.goto(root + "#projects/missing");
  await page.waitForURL(root + "#projects");
}

async function motion(width, height) {
  const page = await newPage(width, height);
  const mobile = width < 600;
  const footer = page.locator(".fineprint a");
  const head = page.locator("#home:focus");
  const train = page.locator(".train");
  const rewinding = ".progress[data-rewinding]";
  const bottom = () => page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));

  await bottom();
  await footer.press("Enter");
  await head.waitFor();
  assert.equal(await page.evaluate(() => scrollY), 0);
  assert.equal(await train.evaluate(el => el.getAnimations().length), 0);
  assert.equal(await page.locator(rewinding).count(), 0);

  await page.emulateMedia({ reducedMotion: "no-preference" });
  const hero = (await page.locator("#home").boundingBox()).height;
  const supported = await page.evaluate(() => CSS.supports("width: 1cqw"));
  for (const theme of ["dark", "light"]) {
    if (theme === "light") await page.locator(".theme").click();
    const samples = [];
    for (const fraction of [0, .20, .55, .20, 0]) {
      await page.evaluate(y => scrollTo(0, y), Math.round(hero * fraction));
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
      const progress = await train.evaluate(el => el.getAnimations()[0]?.effect.getComputedTiming().progress ?? 0);
      samples.push(progress);
      assert(Math.abs(progress - (supported ? fraction / .72 : 0)) < .015, theme + " train position: " + samples);
      assert.equal((await page.locator("#home").boundingBox()).height, hero);
    }
    assert(Math.abs(samples[1] - samples[3]) < .002, "Train did not retrace its path");
  }

  await page.locator('.actions a[href="#contact"]').click();
  await page.waitForSelector("#contact:focus");
  assert.equal(await page.locator(rewinding).count(), 0);
  for (const interrupt of ["keyboard", mobile ? "touch" : "wheel", "preference"]) {
    await bottom();
    if (mobile) await footer.tap();
    else await footer.click();
    await page.waitForSelector(rewinding);
    await page.waitForFunction(() => scrollY < document.documentElement.scrollHeight - innerHeight - 50);
    if (interrupt === "keyboard") await page.keyboard.press("Escape");
    if (interrupt === "touch") await page.touchscreen.tap(100, 25);
    if (interrupt === "wheel") await page.mouse.wheel(0, 100);
    if (interrupt === "preference") await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForSelector(rewinding, { state: "detached" });
    await page.waitForTimeout(100);
    const stopped = await page.evaluate(() => scrollY);
    await page.waitForTimeout(150);
    assert(stopped > 0 && stopped === await page.evaluate(() => scrollY), "Failed interruption by " + interrupt);
    assert.equal(page.url(), root + "#contact");
  }

  await page.emulateMedia({ reducedMotion: "no-preference" });
  if (mobile) {
    await page.locator(".mobile-filter select").selectOption("All");
    await bottom();
    await footer.tap();
  } else {
    // A fragment can receive focus before the browser dispatches hashchange.
    await page.evaluate(() => {
      window.experienceNavigation = new Promise(resolve => window.addEventListener("hashchange", () => resolve(true), { once: true }));
    });
    await page.locator('.wide-nav a[href="#experience"]').click();
    await page.evaluate(() => window.experienceNavigation);
    await page.waitForSelector('.wide-nav a[href="#experience"][aria-current]');
    await page.locator(".back-top").press("Enter");
  }
  await page.waitForSelector(rewinding);
  const previous = await page.evaluate(() => scrollY);
  await page.waitForFunction(start => scrollY < start * .7 && scrollY > 0, previous);
  await head.waitFor({ timeout: 2400 });
  assert.equal(await page.evaluate(() => scrollY), 0);
  assert.equal(page.url(), root + "#home");
  assert.equal(await page.locator(rewinding).count(), 0);
  if (mobile) assert.equal(await page.locator("#projects article a").count(), 22);
  await page.close();
  console.log(width + "px train (" + (supported ? "scroll-linked" : "static fallback") + "), reversal, reduced motion, cancellation and focus passed");
}

async function contact(page) {
  await page.locator('footer nav a[href="#contact"]').click();
  const send = page.locator("form button");
  await send.click();
  await page.waitForSelector("#name:focus");
  assert.equal(await page.locator("form [aria-invalid=true]").count(), 4);
  await page.fill("#name", "Synthetic Example");
  await page.fill("#email", "fixture@example.invalid");
  await page.fill("#subject", "Local test");
  await page.fill("#message", "Offline fixture");
  await send.click();
  await page.waitForSelector("form [role=alert]");
  assert.equal(await page.inputValue("#message"), "Offline fixture");
  await send.click();
  await page.waitForSelector("#contact [role=status]:focus");
  await page.locator("#contact [role=status] button").click();
  await page.waitForSelector("#name:focus");
  assert.equal(await page.inputValue("#message"), "");
}

try {
  await motion(390,844);
  await motion(1440,960);
  const page = await newPage(390,844);
  // macOS WebKit uses Option-Tab to include links in keyboard navigation.
  await page.keyboard.press(engine === webkit ? "Alt+Tab" : "Tab");
  await page.waitForSelector(".skip:focus");
  // Native fragment focus can precede hashchange. Wait for navigation to settle.
  await page.evaluate(() => {
    window.homeNavigation = new Promise(resolve => window.addEventListener("hashchange", () => resolve(true), { once: true }));
  });
  await page.keyboard.press("Enter");
  await page.evaluate(() => window.homeNavigation);
  await page.waitForSelector("#home:focus");
  await page.locator(".open").focus();
  await page.keyboard.press("Enter");
  await page.waitForSelector("dialog[open]");
  await page.keyboard.press("Escape");
  await page.waitForSelector(".open:focus");
  await page.locator(".open").click();
  await page.getByRole("dialog", { name: "Menu" }).waitFor();
  await checkCopy(page, "dialog");
  await page.locator(".menu .system-choice input").check();
  await page.waitForSelector("html.light");
  await page.emulateMedia({colorScheme:"dark"});
  await page.waitForSelector("html.dark");
  await page.keyboard.press("Escape");
  await page.locator(".theme").click();
  await page.reload();
  await page.waitForSelector("html.light .intro");
  await page.locator(".theme").click();
  await navigation(page);
  await catalogue(page);
  await contact(page);
  assert.equal(deliveries, 2);
  const [download] = await Promise.all([page.waitForEvent("download"), page.locator(".bar .resume").click()]);
  assert.deepEqual(await readFile(await download.path()), await readFile("public/Omar_Khattab_Resume.pdf"));
  await page.close();
  console.log("390px navigation, themes, projects, keyboard, mocked contact and PDF passed");
  const desktop = await newPage(1440,960);
  await navigation(desktop);
  await catalogue(desktop);
  await desktop.locator(".browse button").click();
  await desktop.waitForSelector("#project-index a:focus");
  for (const [width,height] of [[320,640],[360,780],[375,812],[390,844],[430,932],[568,320],[640,900],[667,375],[768,1024],[820,1180],[959,900],[960,720],[1024,768],[1180,820],[1280,720],[1440,960],[1920,1080]]) {
    await desktop.setViewportSize({width,height});
    await layout(desktop);
    if (width < 960) {
      await desktop.locator(".open").click();
      await layout(desktop);
      await desktop.keyboard.press("Escape");
    }
  }
  assert.deepEqual(errors, []);
  console.log("Desktop navigation, full catalogue and responsive checks at 17 widths passed");
} finally {
  await browser.close();
}
