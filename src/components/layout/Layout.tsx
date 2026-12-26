import { ReactNode } from "react";
import { useTheme } from "@/hooks/useTheme";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  const themeState = useTheme();
  const { preference, theme, setPreference } = themeState;
  const systemChoice = (
    <label className="system-choice">
      <input type="checkbox" checked={preference === "system"}
        onChange={event => setPreference(event.target.checked ? "system" : theme)} />
      Use device theme
    </label>
  );
  return (
    <>
      <a className="skip" href="#home">Skip to content</a>
      <Navbar theme={theme} toggleTheme={() => setPreference(theme === "dark" ? "light" : "dark")}>
        {systemChoice}
      </Navbar>
      <main>{children}</main>
      <Footer>{systemChoice}</Footer>
    </>
  );
}
