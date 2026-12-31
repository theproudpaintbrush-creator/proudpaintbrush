import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CITIES } from "@/lib/cities";
import { getHub } from "@/lib/services";
import { getAllPosts } from "@/lib/blog";
import { buildHubSchemas } from "@/lib/serviceSchema";
import { getReviewsForService, buildReviewSchema } from "@/lib/reviews";
import ServiceHub from "@/components/ServiceHub";

const TOPIC = /cabinet|kitchen|aqua coat|grain/i;
// Shown first in "From the Blog": helpful posts that had few internal links.
const FEATURED_POSTS: string[] = [
  "say-goodbye-to-grains-aqua-coats-jaw-dropping-transformation-of-cabinets",
];

const BASE_URL = "https://www.theproudpaintbrush.com";

export function generateMetadata(): Metadata {
  const hub = getHub("cabinet");
  if (!hub) return {};
  const url = `${BASE_URL}/cabinet-painting`;
  return {
    title: hub.title,
    description: hub.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: hub.title, description: hub.metaDescription, url, type: "website", images: [{ url: `${BASE_URL}${hub.heroImage}` }] },
    twitter: { card: "summary_large_image", title: hub.title, description: hub.metaDescription, images: [`${BASE_URL}${hub.heroImage}`] },
  };
}

export default function CabinetPaintingHub() {
  const hub = getHub("cabinet");
  if (!hub) notFound();
  // Cabinet has no sub-service spokes, but now has per-city pages to link to.
  const cities = CITIES.map((c) => ({ slug: c.slug, name: c.name }));
  const allPosts = getAllPosts();
  const featured = FEATURED_POSTS.map((slug) => allPosts.find((p) => p.slug === slug)).filter((p) => p !== undefined);
  const topical = allPosts.filter((p) => TOPIC.test(`${p.title} ${p.slug}`) && !FEATURED_POSTS.includes(p.slug));
  const relatedPosts = [...featured, ...topical].slice(0, 6).map((p) => ({ slug: p.slug, title: p.title }));
  const reviews = getReviewsForService("cabinet");
  const schemas = [...buildHubSchemas("cabinet", hub.title, hub.metaDescription, hub.faqs, [], hub.heroImage), ...buildReviewSchema(reviews)];

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ServiceHub hub={hub} subServices={[]} cities={cities} relatedPosts={relatedPosts} reviews={reviews} />
    </>
  );
}
