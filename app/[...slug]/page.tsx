import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, getAllPageKeys, type PageContent } from "@/lib/pages";
import { getCityBySlug } from "@/lib/cities";
import { SERVICE_AREAS, buildOverviewServiceNode, buildServiceNode } from "@/lib/serviceSchema";
import { getReviewsForPage, buildReviewSchema } from "@/lib/reviews";
import ContentPage from "@/components/ContentPage";

const BASE_URL = "https://www.theproudpaintbrush.com";

type RouteParams = { slug: string[] };

// First photo on the page, used for social previews and the Service schema.
const pageImage = (page: PageContent) =>
  (page.bodyHtml.match(/<img src="([^"]+)"/) || [])[1] || page.gallery?.[0]?.src || "/images/hero-stucco-richmond.webp";

export function generateStaticParams(): RouteParams[] {
  return getAllPageKeys().map((key) => ({ slug: key.split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug.join("/"));
  if (!page) return {};
  const url = `${BASE_URL}/${page.key}`;
  const ogPath = pageImage(page);
  // Guard against already-absolute image URLs (e.g. squarespace-cdn) so we don't
  // produce a malformed "https://site.com/https://..." OG image URL.
  const ogImage = /^https?:\/\//.test(ogPath) ? ogPath : `${BASE_URL}${ogPath}`;
  return {
    title: page.title,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: page.title, description: page.metaDescription, url, type: "website", images: [{ url: ogImage }] },
    twitter: { card: "summary_large_image", title: page.title, description: page.metaDescription, images: [ogImage] },
  };
}

export default async function CatchAllContentPage({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const key = slug.join("/");
  const page = getPage(key);
  if (!page) notFound();

  const url = `${BASE_URL}/${page.key}`;
  // Portfolio pages are photo galleries of finished work, so they are typed as
  // an ImageGallery (a kind of CollectionPage) with each photo listed, rather
  // than a plain WebPage that tells search engines nothing about the content.
  // Photos come from page.gallery when set, otherwise from the <img> tags in the body.
  const bodyImages = [...page.bodyHtml.matchAll(/<img\b[^>]*>/g)].map((m) => ({
    src: (m[0].match(/\bsrc="([^"]+)"/) || [])[1] || "",
    alt: (m[0].match(/\balt="([^"]*)"/) || [])[1] || "",
  })).filter((img) => img.src);
  const galleryImages = page.gallery?.length ? page.gallery : bodyImages;
  const isGallery = page.key.startsWith("portfolio/") && galleryImages.length > 0;
  const absolute = (src: string) => (/^https?:\/\//.test(src) ? src : `${BASE_URL}${src}`);
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": isGallery ? "ImageGallery" : "WebPage",
    name: page.h1,
    description: page.metaDescription,
    url,
    ...(isGallery
      ? {
          publisher: { "@id": `${BASE_URL}/#business` },
          associatedMedia: galleryImages.map((g) => ({
            "@type": "ImageObject",
            contentUrl: absolute(g.src),
            description: g.alt,
          })),
        }
      : {}),
  };
  const segs = page.key.split("/");
  const titleCase = (s: string) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      ...segs.map((s, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: titleCase(s),
        item: `${BASE_URL}/${segs.slice(0, i + 1).join("/")}`,
      })),
    ],
  };
  const faqSchema = page.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;
  // Real customer reviews tied to the global business entity (opt-in via page.reviews)
  const reviewSchema = page.reviews ? buildReviewSchema(getReviewsForPage(page.reviews)) : [];
  // Service structured data: opt-in via page.serviceSchema, automatic for
  // /services and the service-area pages.
  const serviceSchema = page.serviceSchema
    ? buildServiceNode({
        path: `/${page.key}`,
        name: page.serviceSchema.name,
        serviceType: page.serviceSchema.serviceType ?? page.serviceSchema.name,
        description: page.metaDescription,
        image: pageImage(page),
        areas: page.serviceSchema.areaServed?.length ? page.serviceSchema.areaServed : SERVICE_AREAS,
      })
    : buildOverviewServiceNode({
        key: page.key,
        cityName: slug[0] === "service-areas" && slug[1] ? getCityBySlug(slug[1])?.name : undefined,
        description: page.metaDescription,
        image: pageImage(page),
      });
  const videoSchemas = (page.videos ?? []).map((v) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: v.title,
    description: v.description,
    thumbnailUrl: [absolute(v.poster ?? `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`)],
    uploadDate: v.uploadDate,
    ...(v.duration ? { duration: v.duration } : {}),
    embedUrl: `https://www.youtube.com/embed/${v.youtubeId}`,
    publisher: { "@id": `${BASE_URL}/#business` },
  }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {serviceSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />}
      {videoSchemas.map((s) => (
        <script key={s.embedUrl} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      {reviewSchema.map((s, i) => (
        <script key={`rev-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ContentPage page={page} />
    </>
  );
}
