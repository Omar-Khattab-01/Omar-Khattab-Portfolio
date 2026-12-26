import { useLayoutEffect, useState } from "react";

type Preference = "light" | "dark" | "system";

function readTheme(): Preference {
  try {
    const stored = localStorage.getItem("theme");
    if (stored === "light" || stored === "system") return stored;
  } catch { /* Storage can be disabled. Keep the choice in memory. */ }
  return "dark";
}

export function useTheme() {
  const [preference, setPreference] = useState(readTheme);
  const [systemLight, setSystemLight] = useState(() => matchMedia("(prefers-color-scheme: light)").matches);
  const theme = preference === "system" ? (systemLight ? "light" : "dark") : preference;

  useLayoutEffect(() => {
    const media = matchMedia("(prefers-color-scheme: light)");
    const update = () => setSystemLight(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#090e1b" : "#f8faff");
    try { localStorage.setItem("theme", preference); } catch { /* Optional persistence. */ }
  }, [theme, preference]);

  return { preference, setPreference, theme };
}
