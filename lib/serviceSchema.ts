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

// Every community the business serves. The LocalBusiness node in app/layout.tsx
// and any service page that isn't about one city use this list.
export const SERVICE_AREAS = [
  "Sugar Land",
  "Richmond",
  "Katy",
  "Missouri City",
  "Fulshear",
  "Rosenberg",
  "West Houston",
  "Southwest Houston",
];

// Most areas are cities. Counties and parts of Houston are not, so they get the
// schema.org type that actually describes them.
export function areaServedNode(name: string) {
  const address = { "@type": "PostalAddress", addressRegion: "TX", addressCountry: "US" };
  if (/ County$/.test(name)) return { "@type": "AdministrativeArea", name, address };
  if (/^(West|Southwest) Houston$/.test(name)) {
    return { "@type": "Place", name, address, containedInPlace: { "@type": "City", name: "Houston" } };
  }
  return { "@type": "City", name, address: { ...address, addressLocality: name } };
}

const absoluteUrl = (src: string) => (/^https?:\/\//.test(src) ? src : `${BASE_URL}${src}`);

// The @id of the Service described on a page, e.g. ".../interior-painting/katy#service".
export const serviceId = (path: string) => `${BASE_URL}${path}#service`;

// The one place a Service node is built. The provider is always the single
// #business entity: city pages describe a service area, not a branch office, so
// they must not declare a LocalBusiness of their own.
export function buildServiceNode(opts: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  areas: string[];
  image?: string;
  // Services this page links to, listed as an OfferCatalog.
  offers?: { name: string; path: string }[];
}) {
  const areas = opts.areas.map(areaServedNode);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(opts.path),
    name: opts.name,
    serviceType: opts.serviceType,
    provider: { "@id": BUSINESS_ID },
    url: `${BASE_URL}${opts.path}`,
    ...(opts.image ? { image: absoluteUrl(opts.image) } : {}),
    areaServed: areas.length === 1 ? areas[0] : areas,
    description: opts.description,
    ...(opts.offers?.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: opts.name,
            itemListElement: opts.offers.map((o) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                "@id": serviceId(o.path),
                name: o.name,
                url: `${BASE_URL}${o.path}`,
              },
            })),
          },
        }
      : {}),
  };
}

// Service node for the content pages that cover several services at once:
// /services, /service-areas and /service-areas/<city>. Returns null for others.
export function buildOverviewServiceNode(opts: {
  key: string;
  cityName?: string;
  description: string;
  image?: string;
}) {
  const { key, cityName, description, image } = opts;
  const isCity = key.startsWith("service-areas/") && Boolean(cityName);
  if (!isCity && key !== "services" && key !== "service-areas") return null;
  const citySlug = isCity ? key.split("/")[1] : "";
  return buildServiceNode({
    path: `/${key}`,
    name: isCity ? `House Painting in ${cityName}` : key === "services" ? "Painting Services" : "House Painting",
    serviceType: key === "services" ? "Painting" : "House Painting",
    description,
    image,
    areas: isCity && cityName ? [cityName] : SERVICE_AREAS,
    offers: [
      ...(["interior", "exterior", "cabinet"] as const).map((parent) =>
        isCity
          ? { name: `${PARENT_LABEL[parent]} in ${cityName}`, path: `${PARENT_PATH[parent]}/${citySlug}` }
          : { name: PARENT_LABEL[parent], path: PARENT_PATH[parent] }
      ),
      { name: "Drywall Repair", path: "/interior-painting/drywall-repair" },
    ],
  });
}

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
  const city = opts?.areaServedCity;

  const serviceSchema = buildServiceNode({
    path: `${parentPath}/${service.slug}`,
    // Cabinet city pages are named after the city alone ("Katy").
    name: city ? `${parentLabel} in ${city}` : service.name,
    serviceType: parentLabel,
    description: service.metaDescription,
    image: service.ogImage,
    areas: city ? [city] : service.areaServed?.length ? service.areaServed : SERVICE_AREAS,
  });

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
  subServices: { slug: string; name: string }[],
  image?: string
) {
  const parentLabel = PARENT_LABEL[parent];
  const parentPath = PARENT_PATH[parent];
  const url = `${BASE_URL}${parentPath}`;

  const serviceSchema = buildServiceNode({
    path: parentPath,
    name: parentLabel,
    serviceType: parentLabel,
    description: metaDescription,
    image,
    areas: SERVICE_AREAS,
  });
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
