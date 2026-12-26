import type { MouseEvent } from "react";

export const sections = ["Home", "Projects", "Experience", "About", "Skills", "Education", "Contact"].map(
  name => ({ name, id: name.toLowerCase() }),
);

export function focusSection(id: string) {
  if (!sections.some(section => section.id === id)) return;
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: "start" });
}

// Only the two explicit return links opt into motion. Ordinary fragment
// navigation, browser history and modified clicks keep their usual behaviour.
export function backToTop(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();

  const start = window.scrollY;
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const arrive = () => {
    if (location.hash !== "#home") history.pushState(null, "", "#home");
    focusSection("home");
  };
  if (!motion.matches || start < 2) return arrive();

  const progress = document.querySelector(".progress");
  const controller = new AbortController();
  const options = { passive: true, capture: true, signal: controller.signal };
  const duration = Math.min(1600, 400 + 340 * Math.sqrt(start / innerHeight));
  const begin = performance.now();
  let expected = start;
  let frame: number;

  function stop() {
    cancelAnimationFrame(frame);
    controller.abort();
    progress?.removeAttribute("data-rewinding");
  }

  function tick(now: number) {
    // Yield to scrollbar drags, native scrolling and assistive navigation.
    if (Math.abs(scrollY - expected) > 2) return stop();
    const t = Math.max(0, (now - begin) / duration);
    if (t >= 1) {
      stop();
      arrive();
      return;
    }
    expected = start * (1 + Math.cos(Math.PI * t)) / 2;
    window.scrollTo({ top: expected, behavior: "instant" });
    frame = requestAnimationFrame(tick);
  }

  for (const type of ["wheel", "touchstart", "touchmove", "pointerdown", "keydown", "hashchange", "popstate", "pagehide"]) {
    window.addEventListener(type, stop, options);
  }
  document.addEventListener("visibilitychange", stop, options);
  motion.addEventListener("change", stop, options);
  progress?.setAttribute("data-rewinding", "");
  frame = requestAnimationFrame(tick);
}
