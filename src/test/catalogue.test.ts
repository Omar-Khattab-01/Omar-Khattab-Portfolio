import { describe, expect, it } from "vitest";
import { projects, projectCategories } from "@/data/projects";
import { featured, projectAtHash, projectHash, searchProjects } from "@/lib/catalogue";

describe("project navigation", () => {
  it("resolves every listed project by a unique shareable hash", () => {
    expect(projects).toHaveLength(22);
    for (const project of projects) {
      expect(projectAtHash(projectHash(project))).toBe(project);
      expect(project.tech.length).toBeGreaterThan(0);
      expect(project.bullets.length).toBeGreaterThan(0);
    }
    expect(projectAtHash("#projects/unknown")).toBeUndefined();
    expect(projectAtHash("#projects")).toBeUndefined();
  });

  it("shows the curated studies first, with every project present once", () => {
    const all = searchProjects(" ", "All");
    expect(all.slice(0, 3)).toEqual(featured);
    expect(new Set(all)).toEqual(new Set(projects));
    expect(all.length).toBe(projects.length);
  });

  it("keeps the counts aligned to each category", () => {
    expect(projectCategories.map(category => searchProjects("", category).length)).toEqual([22, 4, 5, 4, 2, 7]);
  });

  it("matches multiple words, punctuation and former project names", () => {
    expect(searchProjects("  PaPa  typescript ", "Transit").map(p => p.id)).toEqual(["gtfs-viewer"]);
    expect(searchProjects("OC BUS TRACKER CHAT", "Transit").map(p => p.id)).toEqual(["oc-bus-tracker-chat"]);
    expect(searchProjects("c++", "Coursework & Tools").map(p => p.id)).toContain("university-projects");
    expect(searchProjects("SciFact", "Business Apps")).toEqual([]);
  });

  it("excludes the portfolio itself from search, links and project routes", () => {
    expect(projectAtHash("#projects/omar-khattab-portfolio")).toBeUndefined();
    expect(searchProjects("portfolio", "All")).toEqual([]);
    expect(searchProjects("", "Web & Mobile").map(p => p.id)).toEqual(["brightsmile-dental-clinic", "byblos-car-rental"]);
    expect(projects.some(p => p.liveUrl === "https://www.omarkhattab.ca/")).toBe(false);
  });

  it("uses a personal voice in the project summaries", () => {
    for (const p of projects) {
      const copy = [p.title, p.summary, p.challenge, p.contribution, p.description, ...p.bullets].join(" ");
      expect(copy).not.toMatch(/\b(?:we|our|ours|us)\b|\u2014|Omar Khattab Portfolio/i);
      expect(p.summary).toMatch(/\b(?:I|my|me)\b/i);
    }
  });

  it("keeps client entries unlinked and all published repository links on the public account", () => {
    expect(projects.filter(p => !p.githubUrl && !p.liveUrl).map(p => p.id)).toEqual([
      "milanos-cashout", "prime-physio-plus", "mr-fez-menu-management",
    ]);
    for (const p of projects) {
      if (p.githubUrl) expect(p.githubUrl).toMatch(/^https:\/\/github\.com\/Omar-Khattab-01\//);
      if (p.liveUrl) expect(new URL(p.liveUrl).protocol).toBe("https:");
    }
  });
});
