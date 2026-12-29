import { getCityBySlug } from "@/lib/cities";
import type { Project } from "@/lib/projects";

export type ProjectLink = { href: string; label: string };

const HUBS = ["/interior-painting", "/exterior-painting", "/cabinet-painting"];

const titleCase = (slug: string) =>
  slug
    .split("-")
    .map((w) => (w === "and" ? w : w[0].toUpperCase() + w.slice(1)))
    .join(" ");

/**
 * Links from a case study back to its city page and the services it shows.
 * A main service goes to its city version when the project has a city.
 */
export function getProjectLinks(project: Project): { heading: string; links: ProjectLink[] } {
  const cities = (project.cities ?? []).flatMap((slug) => getCityBySlug(slug) ?? []);
  const city = cities[0];
  const links = new Map<string, string>();

  for (const c of cities) links.set(`/service-areas/${c.slug}`, `House Painters in ${c.name}`);

  for (const servicePath of project.servicePaths ?? []) {
    const href = servicePath.split("#")[0];
    const label = titleCase(href.split("/").pop()!);
    if (city && HUBS.includes(href)) links.set(`${href}/${city.slug}`, `${label} in ${city.name}`);
    else links.set(href, label);
  }

  return {
    heading: city ? `More Painting Services in ${city.name}` : "Related Painting Services",
    links: [...links].map(([href, label]) => ({ href, label })),
  };
}
