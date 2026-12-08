import type { ServiceContent, ServiceParent } from "@/lib/services";

const BASE_URL = "https://www.theproudpaintbrush.com";
const BUSINESS_ID = `${BASE_URL}/#business`;
// NOTE: aggregateRating must NOT be attached to a schema.org/Service node.
// Service is not a type Google supports for review snippets, so doing so
// triggers the Search Console error "Invalid object type for field
// '<parent_node>'". The business-wide rating lives on the LocalBusiness
// (#business) node in app/layout.tsx, which renders on every page.

const PARENT_LABEL: Record<ServiceParent, string> = {
  interior: "Interior Painting",
  exterior: "Exterior Painting",
  cabinet: "Cabinet Painting",
};
const PARENT_PATH: Record<ServiceParent, string> = {
  interior: "/interior-painting",
  exterior: "/exterior-painting",
  cabinet: "/cabinet-painting",
};

// Builds the JSON-LD graph for a service detail page:
// Service, optional FAQPage, BreadcrumbList. (The business-wide rating lives on
// the LocalBusiness node in layout.tsx — never attach it to a Service node.)
export function buildServiceSchemas(
  service: ServiceContent,
  opts?: {
    areaServedCity?: string;
  }
) {
  const parentPath = PARENT_PATH[service.parent];
  const parentLabel = PARENT_LABEL[service.parent];
  const url = `${BASE_URL}${parentPath}/${service.slug}`;
  const areaCities = opts?.areaServedCity ? [opts.areaServedCity] : service.areaServed?.length ? service.areaServed : ["Sugar Land"];
  const areaServed = areaCities.map((name) => ({
    "@type": "City",
    name,
    address: { "@type": "PostalAddress", addressRegion: "TX", addressCountry: "US" },
  }));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: parentLabel,
    provider: { "@id": BUSINESS_ID },
    url,
    areaServed: areaServed.length === 1 ? areaServed[0] : areaServed,
    description: service.metaDescription,
  };

  const faqSchema = service.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: parentLabel, item: `${BASE_URL}${parentPath}` },
      { "@type": "ListItem", position: 3, name: service.name, item: url },
    ],
  };

  return [serviceSchema, faqSchema, breadcrumb].filter(Boolean);
}

// JSON-LD for a service HUB page: LocalBusiness, Service, FAQPage (optional),
// BreadcrumbList, and an ItemList of the sub-services it links to.
export function buildHubSchemas(
  parent: ServiceParent,
  title: string,
  metaDescription: string,
  faqs: { q: string; a: string }[],
  subServices: { slug: string; name: string }[]
) {
  const parentLabel = PARENT_LABEL[parent];
  const parentPath = PARENT_PATH[parent];
  const url = `${BASE_URL}${parentPath}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: parentLabel,
    serviceType: parentLabel,
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: "Sugar Land", address: { "@type": "PostalAddress", addressRegion: "TX", addressCountry: "US" } },
    description: metaDescription,
  };
  const itemList = subServices.length
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        itemListElement: subServices.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.name,
          url: `${url}/${s.slug}`,
        })),
      }
    : null;
  const faqSchema = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: parentLabel, item: url },
    ],
  };
  return [serviceSchema, itemList, faqSchema, breadcrumb].filter(Boolean);
}
