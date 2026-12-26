import { useEffect, useState } from "react";
import { ArrowUpRight, Github, Link2 } from "lucide-react";
import { Modal } from "@/components/layout/Modal";
import type { Project } from "@/data/projects";

interface Props {
  project: Project;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: Props) {
  const [copy, setCopy] = useState<"ready" | "copied" | "manual">("ready");

  useEffect(() => {
    const original = document.title;
    document.title = project.title + " | Omar Khattab";
    return () => { document.title = original; };
  }, [project]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopy("copied");
    } catch {
      setCopy("manual");
    }
  }

  return (
    <Modal
      labelId="study-title"
      closeLabel="Close project details"
      heading={<div className="study-meta">{project.category} <span> / </span> {project.date}</div>}
      variant="study"
      onClose={onClose}
    >
      <h2 id="study-title">{project.title}</h2>
      {project.category === "Transit" &&
        <p className="independent">I built this independently. OC Transpo doesn’t endorse it.</p>}
      <ul className="tags" aria-label="Technologies">
        {project.tech.map(tech => <li key={tech}>{tech}</li>)}
      </ul>
      <div className="study-links">
        {project.githubUrl && <a className="button primary" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
          <Github size={17} /> GitHub <ArrowUpRight size={15} />
        </a>}
        {project.liveUrl && <a className="button secondary" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          Open app <ArrowUpRight size={16} />
        </a>}
        {project.relatedRepositories?.map(repo => (
          <a key={repo.url} className="button secondary" href={repo.url} target="_blank" rel="noopener noreferrer">
            {repo.label} <ArrowUpRight size={16} />
          </a>
        ))}
        <button type="button" className="button secondary" onClick={copyLink}>
          <Link2 size={17} /> <span aria-live="polite">{copy === "copied" ? "Link copied" : "Copy link"}</span>
        </button>
        {copy === "manual" && <label>Copy this link<input readOnly value={location.href} onFocus={e => e.target.select()} /></label>}
      </div>
      {project.challenge && <><h3>The problem</h3><p>{project.challenge}</p></>}
      {project.contribution && <><h3>My contribution</h3><p>{project.contribution}</p></>}
      <h3>{project.challenge ? "How it works" : "Overview"}</h3>
      <p>{project.description}</p>
      <h3>Project details</h3>
      <ul className="details">{project.bullets.map(line => <li key={line}>{line}</li>)}</ul>
    </Modal>
  );
}
