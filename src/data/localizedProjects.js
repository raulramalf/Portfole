import { projects } from "./projects";
import { projectsEn } from "./projects.en";

// Devuelve los proyectos con los textos en el idioma pedido (el español es la base).
export function getProjects(lang) {
  if (lang !== "en") return projects;
  return projects.map((p) => {
    const t = projectsEn[p.name];
    if (!t) return p;
    return {
      ...p,
      tag: t.tag ?? p.tag,
      description: t.description ?? p.description,
      hrefLabel: p.hrefLabel ? t.hrefLabel ?? p.hrefLabel : p.hrefLabel,
      notes: p.notes ? t.notes ?? p.notes : p.notes,
      media: p.media?.map((m, i) => ({ ...m, alt: t.media?.[i] ?? m.alt })),
      details: p.details?.map((d, i) => t.details?.[i] ?? d),
    };
  });
}
