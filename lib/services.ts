import fs from "node:fs";
import path from "node:path";
import { fillSiteTokens } from "@/lib/site";

export type ServiceFaq = { q: string; a: string };
export type ServiceParent = "interior" | "exterior" | "cabinet";

export type ServiceContent = {
  slug: string;
  parent: ServiceParent;
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  ogImage: string;
  sourceUrl: string;
  bodyHtml: string;
  faqs: ServiceFaq[];
  wordCount: number;
  // Optional interactive before/after comparison shown in place of the feature
  // image.
  beforeAfter?: { before: { src: string; alt: string }; after: { src: string; alt: string } };
  // Cities listed as areaServed on the Service JSON-LD (default: Sugar Land only).
  areaServed?: string[];
  // Show the "Text us a photo for a fast quote" CTA (repair-style pages).
  photoQuote?: boolean;
  // Optional project-photo section. Any photo/pair whose src contains "TODO_" is
  // a placeholder: it is not rendered as an image, and a clearly marked
  // "photos coming soon" note is shown in its place.
  photos?: {
    heading: string;
    intro?: string;
    items: { src: string; alt: string }[];
    beforeAfterPairs?: { before: { src: string; alt: string }; after: { src: string; alt: string } }[];
  };
};

const servicesDir = path.join(process.cwd(), "content", "services");

export function getServiceSlugs(parent: ServiceParent): string[] {
  const dir = path.join(servicesDir, parent);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, ""));
}

export function getService(parent: ServiceParent, slug: string): ServiceContent | null {
  const file = path.join(servicesDir, parent, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fillSiteTokens(fs.readFileSync(file, "utf-8"))) as ServiceContent;
}

export function getServicesByParent(parent: ServiceParent): ServiceContent[] {
  return getServiceSlugs(parent)
    .map((slug) => getService(parent, slug))
    .filter((s): s is ServiceContent => s !== null)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export type HubContent = {
  parent: ServiceParent;
  title: string;
  metaDescription: string;
  h1: string;
  heroImage: string;
  heroAlt: string;
  /** Optional crew/process photo shown under the intro paragraphs. */
  introImage?: { src: string; alt: string };
  intro: string[];
  servicesHeading: string;
  servicesIntro: string;
  whyHeading: string;
  whyCards: { title: string; desc: string }[];
  processHeading: string;
  process: { title: string; desc: string }[];
  faqs: ServiceFaq[];
  relatedLinks?: { href: string; label: string }[];
  galleryHeading?: string;
  galleryIntro?: string;
  gallery?: { src: string; alt: string; caption?: string }[];
  priceTeaser?: { heading: string; range: string; note: string; href: string; linkLabel: string };
  // Optional extra prose section rendered after the intro (used by the cabinet
  // hub to expand thin content with spray-vs-brush / repaint-vs-replace copy).
  sections?: { heading: string; body: string[]; link?: { href: string; label: string } }[];
  // Optional add-on upsell section (exterior: front door + fence). Rendered with
  // an anchor id so other pages and redirects can deep-link to it.
  addOns?: {
    id: string;
    heading: string;
    intro: string;
    items: { title: string; desc: string }[];
    beforeAfter?: { before: { src: string; alt: string }; after: { src: string; alt: string } };
    note?: string;
  };
};

export function getHub(parent: ServiceParent): HubContent | null {
  const file = path.join(process.cwd(), "content", "hubs", `${parent}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fillSiteTokens(fs.readFileSync(file, "utf-8"))) as HubContent;
}
