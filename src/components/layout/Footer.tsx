import type { ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import { backToTop, sections } from "@/lib/scroll";
import { Profiles } from "./Links";

export function Footer({ children }: { children: ReactNode }) {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-main">
          <a className="brand" href="#home"><img src="/mark.svg" width="42" height="30" alt="" />My portfolio</a>
          <nav aria-label="Footer">
            {sections.map(({ name, id }) => <a key={id} href={"#" + id}>{name}</a>)}
          </nav>
          <Profiles />
        </div>
        <div className="fineprint">
          <span>© {new Date().getFullYear()} Omar Khattab</span>
          {children}
          <a href="#home" onClick={backToTop}>Back to top <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
