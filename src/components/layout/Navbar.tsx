import { useEffect, useState, type ReactNode } from "react";
import { ArrowUp, Menu, Moon, Sun } from "lucide-react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { backToTop, sections } from "@/lib/scroll";
import { ResumeLink } from "./Links";
import { Modal } from "./Modal";

interface Props {
  theme: "dark" | "light";
  toggleTheme: () => void;
  children: ReactNode;
}

export function Navbar({ theme, toggleTheme, children }: Props) {
  const [open, setOpen] = useState(false);
  const { active, progress } = useScrollProgress();

  useEffect(() => {
    const wide = matchMedia("(min-width: 60rem)");
    const close = () => setOpen(false);
    wide.addEventListener("change", close);
    window.addEventListener("hashchange", close);
    return () => {
      wide.removeEventListener("change", close);
      window.removeEventListener("hashchange", close);
    };
  }, []);

  const links = sections.map(({ name, id }) => (
    <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>
      {name}
    </a>
  ));

  return (
    <header className="mast">
      <div className="wrap bar">
        <a className="brand" aria-label="Home" href="#home">
          <img src="/mark.svg" alt="" width="48" height="34" />
        </a>
        <nav className="wide-nav" aria-label="Main">{links}</nav>
        <div className="tools">
          <button className="icon-button theme" onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          <ResumeLink />
          <button className="icon-button open" onClick={() => setOpen(true)}
            aria-expanded={open} aria-label="Open menu" aria-haspopup="dialog"><Menu /></button>
        </div>
      </div>
      <div ref={progress} aria-hidden="true" className="progress" />
      {active !== "home" && active !== "contact" && <a className="back-top icon-button" aria-label="Back to top" href="#home" onClick={backToTop}><ArrowUp /></a>}
      {open && (
        <Modal labelId="menu-title" closeLabel="Close menu" variant="menu"
          heading={<h2 id="menu-title">Menu</h2>} onClose={() => setOpen(false)}>
          <nav aria-label="Mobile">{links}</nav>
          {children}
          <ResumeLink label="Download my résumé" />
        </Modal>
      )}
    </header>
  );
}
