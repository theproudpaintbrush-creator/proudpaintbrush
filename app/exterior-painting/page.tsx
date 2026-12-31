import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CITIES } from "@/lib/cities";
import { getHub, getServicesByParent } from "@/lib/services";
import { getAllPosts } from "@/lib/blog";
import { buildHubSchemas } from "@/lib/serviceSchema";
import { getReviewsForService, buildReviewSchema } from "@/lib/reviews";
import ServiceHub from "@/components/ServiceHub";

const TOPIC = /exterior|stucco|fence|deck|brick|siding|hoa|hurricane|fade|curb|prep/i;
// Shown first in "From the Blog": helpful posts that had few internal links.
const FEATURED_POSTS: string[] = [
  "stop-before-you-paint-your-exterior-read-this",
  "why-you-should-paint-your-stucco-before-its-too-late",
  "stucco-vs-brick",
  "how-to-hurricane-proof-your-exterior",
  "exterior-color-that-wont-fade-in-texas-heat",
  "exterior-house-painting-cost-in-sugar-land",
];

const BASE_URL = "https://www.theproudpaintbrush.com";

export function generateMetadata(): Metadata {
  const hub = getHub("exterior");
  if (!hub) return {};
  const url = `${BASE_URL}/exterior-painting`;
  return {
    title: hub.title,
    description: hub.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: hub.title, description: hub.metaDescription, url, type: "website", images: [{ url: `${BASE_URL}${hub.heroImage}` }] },
    twitter: { card: "summary_large_image", title: hub.title, description: hub.metaDescription, images: [`${BASE_URL}${hub.heroImage}`] },
  };
}

export default function ExteriorPaintingHub() {
  const hub = getHub("exterior");
  if (!hub) notFound();
  const subServices = getServicesByParent("exterior").map((s) => ({ slug: s.slug, name: s.name }));
  const cities = CITIES.map((c) => ({ slug: c.slug, name: c.name }));
  const allPosts = getAllPosts();
  const featured = FEATURED_POSTS.map((slug) => allPosts.find((p) => p.slug === slug)).filter((p) => p !== undefined);
  const topical = allPosts.filter((p) => TOPIC.test(`${p.title} ${p.slug}`) && !FEATURED_POSTS.includes(p.slug));
  const relatedPosts = [...featured, ...topical].slice(0, 6).map((p) => ({ slug: p.slug, title: p.title }));
  const reviews = getReviewsForService("exterior");
  const schemas = [...buildHubSchemas("exterior", hub.title, hub.metaDescription, hub.faqs, subServices, hub.heroImage), ...buildReviewSchema(reviews)];

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ServiceHub hub={hub} subServices={subServices} cities={cities} relatedPosts={relatedPosts} reviews={reviews} />
    </>
  );
}
