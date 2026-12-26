import { projects, type Category, type Project } from "@/data/projects";

const picks = ["gtfs-release-validator", "project-tracker", "scifact-retrieval-experiments"];
export const featured = picks.map(id => projects.find(p => p.id === id)!);
const ordered = [...featured, ...projects.filter(project => !picks.includes(project.id))];

export function searchProjects(query: string, category: Category) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  return ordered.filter(p => {
    if (category !== "All" && p.category !== category) return false;
    const content = [p.title, p.category, p.date, p.summary, p.challenge, p.contribution, p.description,
      ...p.bullets, ...p.tech].join(" ").toLowerCase();
    return terms.every(term => content.includes(term));
  });
}

export function projectHash(project: Project) {
  return "#projects/" + project.id;
}

export function projectAtHash(hash: string) {
  return projects.find(project => projectHash(project) === hash);
}
