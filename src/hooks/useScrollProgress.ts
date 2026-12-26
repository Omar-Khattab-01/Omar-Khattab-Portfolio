import { useEffect, useState, useRef } from "react";
import { sections } from "@/lib/scroll";

export function useScrollProgress() {
  const [active, setActive] = useState("home");
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)!);
    // Share this frame only on browsers that can mask the train but lack scroll timelines.
    const timeline = CSS.supports("(animation-timeline: view()) and (animation-range: exit-crossing 0% exit-crossing 72%)");
    const train = !timeline && CSS.supports("width: 1cqw") ? document.querySelector<HTMLElement>(".train") : null;
    let lastTravel = 0;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - innerHeight;
      const ratio = Math.min(1, Math.max(0, scrollY / Math.max(1, distance)));
      // Tall sections (e.g. the full project list) may never reach a percentage threshold.
      const at = targets.filter(el => el.getBoundingClientRect().top <= Math.min(160, innerHeight * 0.35));
      if (train) {
        const travel = Math.min(1, Math.max(0, scrollY / (targets[0].offsetHeight * .72)));
        if (travel !== lastTravel) train.style.setProperty("--travel", String(travel));
        lastTravel = travel;
      }
      progress.current?.style.setProperty("--read", String(ratio));
      setActive(ratio === 1 ? "contact" : at.at(-1)?.id ?? "home");
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resize.disconnect();
    };
  }, []);

  return { active, progress };
}
