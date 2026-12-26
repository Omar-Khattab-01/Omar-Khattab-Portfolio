export const sections = ["Home", "Projects", "Experience", "About", "Skills", "Education", "Contact"].map(
  name => ({ name, id: name.toLowerCase() }),
);

export function focusSection(id: string) {
  if (!sections.some(section => section.id === id)) return;
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: "start" });
}
