import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, ChevronDown, Github, Search, SlidersHorizontal, X } from "lucide-react";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { ProjectArt } from "@/components/projects/ProjectArt";
import { projectCategories, projects, type Category, type Project } from "@/data/projects";
import { featured, projectAtHash, projectHash, searchProjects } from "@/lib/catalogue";
import { focusSection } from "@/lib/scroll";

export default function Projects() {
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(() => projectAtHash(location.hash));
  const input = useRef<HTMLInputElement>(null);
  const direct = useRef(Boolean(selected));

  const filtering = category !== "All" || Boolean(query.trim());
  const results = searchProjects(query, category);
  const showAll = expanded || filtering;
  const current = showAll ? category : "Featured";
  const cards = filtering ? [] : featured;
  const rows = showAll ? results.slice(cards.length) : [];
  const count = cards.length + rows.length;

  useEffect(() => {
    const sync = () => {
      const project = projectAtHash(location.hash);
      setSelected(project);
      if (!project && location.hash.startsWith("#projects/")) {
        history.replaceState(null, "", "#projects");
        focusSection("projects");
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function open(event: MouseEvent<HTMLAnchorElement>, project: Project) {
    // Leave modified clicks to the browser so every card also works in a new tab.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    direct.current = false;
    // Pointer activation on WebKit may leave focus elsewhere. Give the native
    // dialog one reliable return target instead of moving focus after it closes.
    event.currentTarget.focus({ preventScroll: true });
    history.pushState({ fromCatalogue: true }, "", projectHash(project));
    setSelected(project);
  }

  function close() {
    if (!direct.current && history.state?.fromCatalogue) {
      history.back();
    } else {
      history.replaceState(null, "", "#projects");
      setSelected(undefined);
      requestAnimationFrame(() => focusSection("projects"));
    }
  }

  function reset() {
    setCategory("All");
    setQuery("");
    input.current?.focus();
  }

  const options = ["Featured", ...projectCategories] as const;
  function choose(name: typeof options[number]) {
    if (name === "Featured") setQuery("");
    setExpanded(name !== "Featured");
    setCategory(name === "Featured" ? "All" : name);
  }

  const categoryLabel = (name: typeof options[number]) => {
    if (name === "Featured") return name;
    const total = name === "All" ? projects.length : projects.filter(p => p.category === name).length;
    return name + " (" + total + ")";
  };

  return (
    <section id="projects" className="block-section" tabIndex={-1} aria-labelledby="project-title">
      <div className="wrap">
        <div className="project-header">
          <h2 id="project-title">Projects <span>{projects.length}</span></h2>
          <label className="search">
            <Search size={18} />
            <input ref={input} type="search" placeholder="Search projects or tech" aria-label="Search projects or technology"
              value={query} onChange={event => setQuery(event.target.value)} />
          </label>
          <label className="mobile-filter">
            <SlidersHorizontal size={17} /><span>{current}</span><ChevronDown size={16} />
            <select aria-label="Filter by category" value={current} onChange={event => choose(event.target.value as typeof options[number])}>
              {options.map(name => <option value={name} key={name}>{categoryLabel(name)}</option>)}
            </select>
          </label>
        </div>
        <div role="group" className="filters" aria-label="Filter projects by category">
          {options.map(name => (
            <button type="button" key={name} aria-pressed={name === current} onClick={() => choose(name)}>
              {categoryLabel(name)}
            </button>
          ))}
        </div>
        <div className={filtering ? "result-line" : "visually-hidden"}>
          <span role="status">{count} of {projects.length} projects</span>
          {filtering && <button onClick={reset}><X size={16} /> Clear filters</button>}
        </div>
        {!count && <p className="empty">No matches. Try another technology or clear the filters.</p>}
        {cards.length > 0 &&
          <div className="features">
            {cards.map(p => (
              <article key={p.id}>
                <a href={projectHash(p)} aria-haspopup="dialog" onClick={event => open(event, p)}>
                  <ProjectArt id={p.id} />
                  <div className="card-copy">
                    <div className="kind">{p.category} <span>·</span> {p.date}</div>
                    <h3>{p.title}<ArrowUpRight size={21} /></h3>
                    <p>{p.summary}</p>
                    <ul className="tags">{p.tech.slice(0, 3).map(t => <li key={t}>{t}</li>)}</ul>
                  </div>
                </a>
              </article>
            ))}
          </div>
        }
        <div id="project-index" className="project-index">
          {rows.map(p => (
            <article key={p.id}>
              <a href={projectHash(p)} aria-haspopup="dialog" onClick={event => open(event, p)}>
                <div className="kind">{p.category} <span>·</span> {p.date}</div>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                </div>
                <div className="stack">{p.tech.slice(0, 3).join(" · ")}</div>
                <ArrowUpRight size={21} />
              </a>
            </article>
          ))}
        </div>
        <div className="browse">
          {!filtering && <button className="button secondary" aria-expanded={expanded} aria-controls="project-index"
            onClick={() => {
              setExpanded(!expanded);
              requestAnimationFrame(() => {
                if (expanded) focusSection("projects");
                else {
                  const first = document.querySelector<HTMLAnchorElement>("#project-index a");
                  first?.focus({ preventScroll: true });
                  first?.scrollIntoView({ block: "start" });
                }
              });
            }}>
            {expanded ? "Show featured only" : "View all " + projects.length + " projects"} <ChevronDown size={17} />
          </button>}
          <a href="https://github.com/Omar-Khattab-01?tab=repositories" target="_blank" rel="noopener noreferrer">
            <Github size={17} /> My repositories <ArrowUpRight size={15} />
          </a>
        </div>
        <p className="disclaimer">I build these transit tools independently. OC Transpo doesn’t publish or endorse them.</p>
      </div>
      {selected && <ProjectModal project={selected} onClose={close} />}
    </section>
  );
}
