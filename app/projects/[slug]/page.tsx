import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getProject, getProjectSlugs, type ProjectPhoto } from "@/lib/projects";
import { SITE_URL, BOOKING_URL } from "@/lib/site";
import { getProjectLinks } from "@/lib/projectLinks";
import { serviceId } from "@/lib/serviceSchema";
import LiteYouTube from "@/components/LiteYouTube";

type RouteParams = { slug: string };

function PhotoFigure({ photo, wide }: { photo: ProjectPhoto; wide?: boolean }) {
  return (
    <figure className="m-0">
      <div className={`relative w-full overflow-hidden rounded-lg ${wide ? "aspect-video" : "h-64"}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={wide ? "(max-width: 896px) 100vw, 864px" : "(max-width: 640px) 100vw, 50vw"}
          className="object-cover object-center"
          loading="lazy"
        />
      </div>
      {photo.caption && <figcaption className="text-sm text-gray-500 mt-2">{photo.caption}</figcaption>}
    </figure>
  );
}

export function generateStaticParams(): RouteParams[] {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = `${SITE_URL}/projects/${project.slug}`;
  const ogImage = `${SITE_URL}${project.photos[project.photos.length - 1]?.src || project.photos[0].src}`;
  return {
    title: project.title,
    description: project.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: project.title,
      description: project.metaDescription,
      url,
      type: "article",
      images: [{ url: ogImage }],
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.metaDescription, images: [ogImage] },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const url = `${SITE_URL}/projects/${project.slug}`;
  const related = getProjectLinks(project);
  const { article } = project;
  const sectionPhotos = new Set((project.sections ?? []).flatMap((s) => s.photos ?? []));
  const gridPhotos = project.photos.filter((_, i) => !sectionPhotos.has(i));

  // CreativeWork describes the project; associatedMedia carries an ImageObject
  // for every photo so each image is a first-class entity for search.
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": article ? "Article" : "CreativeWork",
    name: project.h1,
    description: project.metaDescription,
    url,
    dateCreated: project.date,
    creator: { "@id": `${SITE_URL}/#business` },
    locationCreated: { "@type": "Place", name: project.city },
    about: article
      ? {
          "@type": "LandmarksOrHistoricalBuildings",
          name: article.landmark.name,
          description: article.landmark.description,
          address: {
            "@type": "PostalAddress",
            streetAddress: article.landmark.streetAddress,
            addressLocality: article.landmark.locality,
            addressRegion: "TX",
            postalCode: article.landmark.postalCode,
            addressCountry: "US",
          },
        }
      : project.services,
    // Long-form case studies are Articles (a CreativeWork subtype). They point
    // at the sitewide business entity and the city's existing Service node.
    ...(article
      ? {
          headline: project.h1,
          image: [`${SITE_URL}${project.photos[project.photos.length - 1].src}`],
          author: { "@id": `${SITE_URL}/#business` },
          publisher: { "@id": `${SITE_URL}/#business` },
          datePublished: article.published,
          dateModified: article.modified ?? article.published,
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          keywords: project.services,
          mentions: [
            { "@type": "Organization", name: article.partner.name, url: article.partner.url },
            ...(project.kind && project.cities?.[0]
              ? [{ "@type": "Service", "@id": serviceId(`/${project.kind}-painting/${project.cities[0]}`) }]
              : []),
          ],
        }
      : {}),
    material: project.products.length > 0 ? project.products : undefined,
    associatedMedia: project.photos.map((ph) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE_URL}${ph.src}`,
      caption: ph.caption || ph.alt,
      description: ph.alt,
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
      { "@type": "ListItem", position: 3, name: project.h1, item: url },
    ],
  };
  const faqSchema = project.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: project.faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      <article className="bg-white">
        <header className="bg-[#1a2e44] text-white py-14 px-4">
          <div className="max-w-4xl mx-auto">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs sm:text-sm text-white/60 tracking-wide uppercase">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/projects" className="hover:text-white">Projects</Link>
              <span className="mx-2">/</span>
              <span className="text-white">{project.neighborhood}</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7fb0d8] mb-2">
              {project.neighborhood} · Completed {project.completed}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold">{project.h1}</h1>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* META */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 border-b border-gray-200 pb-10">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">Location</dt>
              <dd className="text-[#111111]">{project.city}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">Services</dt>
              <dd className="text-[#111111]">{project.services.join(", ")}</dd>
            </div>
            {project.products.length > 0 && (
              <div>
                <dt className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">Products</dt>
                <dd className="text-[#111111]">{project.products.join(", ")}</dd>
              </div>
            )}
          </dl>

          {/* SUMMARY (optional) */}
          {project.summary && (
            <p className="text-lg text-[#111111] leading-relaxed mb-10 border-l-4 border-[#4B83B2] pl-5">
              {project.summary}
            </p>
          )}

          {/* AT A GLANCE (optional) */}
          {project.facts && project.facts.length > 0 && (
            <section className="bg-[#eef1f5] rounded-xl p-6 sm:p-8 mb-12">
              <h2 className="text-xl font-bold text-[#1a2e44] mb-5">At a Glance</h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {project.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-1">{f.label}</dt>
                    <dd className="text-[#111111]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* NARRATIVE */}
          <div className="prose max-w-none mb-12">
            {project.narrative.map((p, i) => (
              <p key={i} className="text-gray-700 leading-relaxed mb-5 text-lg">{p}</p>
            ))}
          </div>

          {/* SECTIONS (optional, long-form case studies) */}
          {project.sections?.map((s) => (
            <section key={s.heading} className="mb-12">
              <h2 className="text-2xl font-bold text-[#1a2e44] mb-4">{s.heading}</h2>
              <div className="text-gray-700 leading-relaxed text-lg [&_a]:text-[#3A6A96] [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-4 [&_strong]:text-[#1a2e44]">
                {s.paragraphs?.map((p) => <p key={p} className="mb-5" dangerouslySetInnerHTML={{ __html: p }} />)}
                {s.bullets && (
                  <ul className="list-disc pl-6 mb-5 space-y-2">
                    {s.bullets.map((b) => <li key={b} dangerouslySetInnerHTML={{ __html: b }} />)}
                  </ul>
                )}
                {s.closing && <p className="mb-5" dangerouslySetInnerHTML={{ __html: s.closing }} />}
              </div>
              {s.photos && s.photos.length > 0 && (
                <div className={`grid grid-cols-1 gap-5 mt-6 ${s.photos.length > 1 ? "sm:grid-cols-2" : ""}`}>
                  {s.photos.map((i) => (
                    <PhotoFigure key={project.photos[i].src} photo={project.photos[i]} wide={s.photos!.length === 1} />
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* PULL QUOTE (optional) */}
          {project.quote && (
            <figure className="bg-[#1a2e44] text-white rounded-xl px-6 py-10 sm:px-12 mb-12">
              <blockquote className="text-2xl sm:text-3xl font-semibold leading-snug">
                &ldquo;{project.quote.text}&rdquo;
              </blockquote>
              <figcaption className="mt-6">
                <span className="block font-bold">{project.quote.name}</span>
                <span className="block text-white/70">{project.quote.role}</span>
              </figcaption>
            </figure>
          )}

          {/* VIDEOS (optional) */}
          {project.videos && project.videos.length > 0 && (
            <div className="grid grid-cols-1 gap-6 mb-12">
              {project.videos.map((v) => (
                <figure key={v.youtubeId} className="m-0">
                  <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
                    <LiteYouTube id={v.youtubeId} label={v.title} poster={v.poster} />
                  </div>
                  {v.caption && <figcaption className="text-sm text-gray-500 mt-2">{v.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}

          {/* PHOTOS */}
          {gridPhotos.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
              {gridPhotos.map((ph) => <PhotoFigure key={ph.src} photo={ph} />)}
            </div>
          )}

          {/* FAQ (optional) */}
          {project.faqs && project.faqs.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-[#1a2e44] mb-6">Questions About This Project</h2>
              <div className="space-y-6">
                {project.faqs.map((f) => (
                  <div key={f.q}>
                    <h3 className="font-bold text-[#111111] mb-2">{f.q}</h3>
                    <p className="text-gray-700 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* RELATED: the city page and services this project belongs to */}
          {related.links.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-[#1a2e44] mb-4">{related.heading}</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {related.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="font-semibold text-[#3A6A96] hover:text-[#1a2e44] underline underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* CTA */}
          <div className="bg-[#eef1f5] rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-[#1a2e44] mb-3">Want results like this for your home?</h2>
            <p className="text-gray-600 mb-6">Free 30&ndash;40 minute on-site estimate. No pressure.</p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#4B83B2] text-white hover:bg-[#1a2e44] font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Schedule Your Free Estimate &rarr;
            </a>
          </div>
        </div>
      </article>
    </>
  );
}
