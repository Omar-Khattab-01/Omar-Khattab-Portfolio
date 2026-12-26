import { useEffect, useState, useRef } from "react";
import { sections } from "@/lib/scroll";

export function useScrollProgress() {
  const [active, setActive] = useState("home");
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)!);
    let frame = 0;
    const measure = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - innerHeight;
      const ratio = Math.min(1, Math.max(0, scrollY / Math.max(1, distance)));
      if (progress.current) progress.current.style.transform = "scaleX(" + ratio + ")";
      // Tall sections (e.g. the full project list) may never reach a percentage threshold.
      const at = targets.filter(el => el.getBoundingClientRect().top <= Math.min(160, innerHeight * 0.35));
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
