import Link from "next/link";
import Image from "next/image";
import { getAllProjects, type Project } from "@/lib/projects";

// "Recent projects" cards linking to case studies. Each project opts in with
// `kind`, `cities` and `servicePaths` in its JSON, so pages pick up new case
// studies automatically.
export default function RelatedProjects({
  path,
  city,
  kind,
  heading = "Recent Projects",
  cityName,
  slugs,
}: {
  path?: string; // e.g. "/exterior-painting/brick-painting"
  city?: string; // city slug, e.g. "sugar-land"
  kind?: Project["kind"]; // narrow city matches to interior or exterior work
  heading?: string;
  cityName?: string;
  slugs?: string[]; // hand-picked case studies, e.g. on the homepage
}) {
  const projects = getAllProjects().filter(
    (p) =>
      slugs?.includes(p.slug) ||
      (path && p.servicePaths?.includes(path)) ||
      (city && p.cities?.includes(city) && (!kind || p.kind === kind)),
  );
  // Hand-picked lists keep the order they were given in.
  if (slugs) projects.sort((a, b) => slugs.indexOf(a.slug) - slugs.indexOf(b.slug));
  if (projects.length === 0) return null;
  const shown = projects.slice(0, 4);

  return (
    <section className="bg-[#eef1f5] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-[#1a2e44] text-center mb-3">
          {cityName ? `${heading} in ${cityName}` : heading}
        </h2>
        <p className="text-gray-600 text-center mb-10">
          {shown.some((p) => p.donated)
            ? "Real jobs, including work we donated, with the story and photos behind each."
            : "Real jobs, with the colors, products, timeline and price range for each."}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {shown.map((p) => {
            const photo = p.photos[p.photos.length - 1] ?? p.photos[0];
            return (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#3A6A96] transition-colors"
              >
                <div className="relative w-full h-52">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#3A6A96] mb-1">
                    {p.neighborhood}, {p.city} · {p.completed}
                  </p>
                  <h3 className="text-lg font-bold text-[#1a2e44] group-hover:text-[#3A6A96]">{p.h1}</h3>
                  <span className="mt-2 inline-block text-sm font-semibold text-[#3A6A96]">Read the case study &rarr;</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
