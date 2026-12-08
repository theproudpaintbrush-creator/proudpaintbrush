import type { Metadata } from "next";
import Link from "next/link";
import { CITIES } from "@/lib/cities";
import { BOOKING_EMBED_URL, REVIEW_URL, BOOKING_URL, WEB3FORMS_ACCESS_KEY, PROJECT_MINIMUM_NOTE } from "@/lib/site";
import LeadForm from "@/components/LeadForm";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

const BASE_URL = "https://www.theproudpaintbrush.com";
const PHONE = "(832) 605-0493";
const PHONE_TEL = "+18326050493";
const EMAIL = "sales@theproudpaintbrush.com";

export const metadata: Metadata = {
  title: "Contact The Proud Paintbrush | Sugar Land, TX Painters",
  description:
    "Contact The Proud Paintbrush for a free painting estimate in Sugar Land & Fort Bend County. Call (832) 605-0493, email us, or book a walkthrough online.",
  alternates: { canonical: `${BASE_URL}/contact` },
  openGraph: {
    title: "Contact The Proud Paintbrush | Sugar Land, TX Painters",
    description: "Free painting estimates across Sugar Land & Fort Bend County. Call, email, or book online.",
    url: `${BASE_URL}/contact`,
    type: "website",
    images: [{ url: `${BASE_URL}/images/hero-stucco-richmond.webp` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact The Proud Paintbrush | Sugar Land, TX Painters",
    description: "Free painting estimates across Sugar Land & Fort Bend County. Call, email, or book online.",
    images: [`${BASE_URL}/images/hero-stucco-richmond.webp`],
  },
};

// ContactPage schema only. The rated business entity (LocalBusiness +
// aggregateRating) is emitted once site-wide from app/layout.tsx; we reference
// it here by @id rather than re-declaring it, so /contact never renders a second
// aggregateRating (which triggered GSC's "multiple aggregate ratings" error).
const schema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${BASE_URL}/contact#contactpage`,
  url: `${BASE_URL}/contact`,
  name: "Contact The Proud Paintbrush",
  mainEntity: {
    "@id": `${BASE_URL}/#business`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE_TEL,
      email: EMAIL,
      contactType: "customer service",
      areaServed: "US-TX",
      availableLanguage: "English",
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Contact", path: "/contact" }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* HERO */}
      <section className="bg-[#1a2e44] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Contact The Proud Paintbrush</h1>
          <p className="text-white/85 text-lg max-w-2xl mx-auto">
            Ready for a free estimate, or have a question about your project? We&apos;d love to hear from you — we
            serve Sugar Land and all of Fort Bend County.
          </p>
        </div>
      </section>

      {/* CONTACT METHODS */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Call or Text", value: PHONE, href: `tel:${PHONE_TEL}`, note: "The fastest way to reach us." },
            { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, note: "We reply within one business day." },
            { label: "Book Online", value: "Schedule a walkthrough", href: "#book", note: "Pick a time that works for you." },
          ].map((m) => (
            <a
              key={m.label}
              href={m.href}
              className="block border border-gray-200 hover:border-[#3A6A96] p-6 transition-colors text-center"
            >
              <div className="text-sm font-semibold uppercase tracking-widest text-[#3A6A96] mb-2">{m.label}</div>
              <div className="text-base sm:text-lg font-bold text-[#1a2e44] mb-1 break-words">{m.value}</div>
              <div className="text-sm text-gray-500">{m.note}</div>
            </a>
          ))}
        </div>
      </section>

      {/* BOOKING (primary) */}
      <section id="book" className="bg-gray-50 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1a2e44] mb-3">Request Your Free Estimate</h2>
          <p className="text-gray-600">
            Pick a time below — fully insured and locally owned since 2020. Every estimate is honest, detailed, and no-pressure.
          </p>
        </div>
        <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          <iframe
            title="Book a free painting estimate with The Proud Paintbrush"
            src={BOOKING_EMBED_URL}
            className="w-full"
            style={{ minHeight: "780px", border: 0 }}
            loading="lazy"
          />
        </div>
        <p className="text-center text-sm text-gray-500 mt-4">
          Prefer a new tab?{" "}
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-[#3A6A96] font-medium hover:underline">
            Open the scheduler &rarr;
          </a>
        </p>
        <p className="max-w-2xl mx-auto text-center text-sm text-gray-500 mt-6 leading-relaxed">{PROJECT_MINIMUM_NOTE}</p>
      </section>

      {/* LEAD FORM (secondary — only when configured) */}
      {WEB3FORMS_ACCESS_KEY && (
        <section className="bg-white py-16 px-4 border-t border-gray-100">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a2e44] mb-3">Rather not pick a time?</h2>
              <p className="text-gray-600">
                Leave your details and we&apos;ll reach out within one business day to set up your free estimate.
              </p>
            </div>
            <LeadForm />
          </div>
        </section>
      )}

      {/* GOOGLE REVIEW CTA */}
      <section className="bg-[#3A6A96] text-white py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-3">Already worked with us?</h2>
          <p className="text-white/90 mb-6">
            A quick Google review helps other Fort Bend homeowners find us — and it means the world to our team.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a
              href="https://g.page/r/CaafH5ZU7h7cEBM/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-[#3A6A96] hover:bg-[#1a2e44] hover:text-white font-semibold px-6 py-3 transition-colors"
            >
              Leave a Google review
            </a>
            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border-2 border-white text-white hover:bg-white hover:text-[#3A6A96] font-semibold px-6 py-3 transition-colors"
            >
              Read our reviews
            </a>
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="bg-white py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-[#1a2e44] mb-3">Areas We Serve</h2>
          <p className="text-gray-600 mb-8">Proudly painting homes across Fort Bend County and West Houston:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {CITIES.map((c) => (
              <Link
                key={c.slug}
                href={`/service-areas/${c.slug}`}
                className="border border-gray-200 hover:border-[#3A6A96] hover:text-[#3A6A96] text-[#1a2e44] text-sm font-medium px-4 py-2 transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
          <p className="text-gray-500 text-sm mt-8">Based in Sugar Land, TX 77498 · {PHONE}</p>
        </div>
      </section>
    </>
  );
}
