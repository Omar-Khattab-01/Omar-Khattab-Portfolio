import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { focusSection } from "@/lib/scroll";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Skills from "./pages/Skills";
import Education from "./pages/Education";
import Contact from "./pages/Contact";

export default function App() {
  useEffect(() => {
    const followHash = (event?: HashChangeEvent) => {
      // History restores the opener's exact scroll position when a project closes.
      if (event && new URL(event.oldURL).hash.startsWith("#projects/")) return;
      focusSection(location.hash.slice(1));
    };
    // Direct requests can arrive before the browser has a target to scroll to.
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);

  return (
    <Layout>
      <Home />
      <Projects />
      <Experience />
      <About />
      <Skills />
      <Education />
      <Contact />
    </Layout>
  );
}
