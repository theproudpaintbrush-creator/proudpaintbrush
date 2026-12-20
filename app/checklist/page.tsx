import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import TrustBar from "@/components/TrustBar";
import ProudProcess from "@/components/ProudProcess";
import PriceSummary from "@/components/PriceSummary";
import ReviewCards from "@/components/ReviewCards";
import FaqSection from "@/components/FaqSection";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { getReviewsForPage } from "@/lib/reviews";
import { PHONE_DISPLAY, PHONE_TEL, RATING_VALUE, REVIEW_COUNT, REVIEW_URL, PROJECT_MINIMUM_NOTE } from "@/lib/site";

// Landing page for homeowners who just booked an estimate. The appointment
// confirmation text links here (via the /pre-appointment-checklist redirect), so
// many visitors have never seen the site before: lead with what to expect, then
// build trust (owner, crew, credentials, reviews, pricing) before the visit.

const BASE_URL = "https://www.theproudpaintbrush.com";
const PAGE_URL = `${BASE_URL}/checklist`;
const TITLE = "Pre-Appointment Painting Checklist – Sugar Land, TX";
const DESCRIPTION =
  "Your painting estimate is booked. What to expect at your appointment, a quick checklist to prepare, our pricing, warranty, and who you'll be working with.";
const OG_IMAGE = `${BASE_URL}/images/crew/estimator-reviewing-exterior-with-painter-sugar-land-tx-the-proud-paintbrush.webp`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "website", images: [{ url: OG_IMAGE }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

const appointmentSteps = [
  {
    title: "We arrive on time",
    desc: "You'll get a friendly hello, not a sales pitch. We respect your time and show up when we said we would.",
  },
  {
    title: "We walk the project with you",
    desc: "Most estimates take about 30–45 minutes. We look at every area you want painted, note repairs, and listen to what matters most to you.",
  },
  {
    title: "We talk through options",
    desc: "Products, sheens, colors, prep, and warranty coverage — explained in plain language so you can choose what fits your home and budget.",
  },
  {
    title: "You get a written estimate",
    desc: "Your full scope in writing: areas, prep, products, and price. No vague numbers, no pressure, and no obligation.",
  },
];

const checklist = [
  {
    title: "Your project goals",
    tip: "Getting ready to sell? Freshening up worn walls? Changing the whole look? Knowing the “why” helps us recommend the right products.",
  },
  {
    title: "Rooms and areas to include",
    tip: "Walls, ceilings, trim, doors, cabinets, or exterior sides. Walk the house once and jot down everything you're considering — even the maybes.",
  },
  {
    title: "Repairs and problem spots",
    tip: "Cracks, nail pops, water stains, peeling paint, or wood rot. Point them out and we'll build the repair into your quote.",
  },
  {
    title: "Color ideas and inspiration",
    tip: "Photos, swatches, or saved pins are perfect. Not sure yet? Ask about our color consultation.",
    href: "/color-consultation",
    linkLabel: "Color consultation",
  },
  {
    title: "Your ideal timeline",
    tip: "Holidays, a move-in date, guests coming in? Let us know so we can plan around the dates that matter to you.",
  },
  {
    title: "Access, pets, parking, and HOA",
    tip: "Gate codes, pets that need to stay in, where we can park, and whether your HOA needs to approve exterior colors.",
  },
  {
    title: "Finish and durability needs",
    tip: "Kids, pets, high-traffic hallways, or a kitchen that needs to wipe clean. This guides the sheen and product line we recommend.",
  },
  {
    title: "A rough budget range",
    tip: "It's fine to share one. We can prioritize areas or phase the project so you get the most impact for your investment.",
    href: "#pricing",
    linkLabel: "See typical prices",
  },
];

const painterQuestions = [
  "Are you insured, and can I see a certificate?",
  "Is your warranty in writing? What does it cover?",
  "What prep is included in the price?",
  "Which paint brand and product line will you use?",
  "Who will actually be working in my home?",
  "How will you protect my floors, furniture, and landscaping?",
  "Do you clean up at the end of every day?",
];

const credentials = [
  {
    title: "Fully Insured · $1M Liability",
    desc: "General liability coverage protects your home if the unexpected happens. A certificate of insurance is available on request.",
  },
  {
    title: "2 & 5-Year Written Warranty",
    desc: "Our workmanship is backed in writing, not a verbal promise. We explain exactly what's covered before you ever book.",
    href: "/warranty",
  },
  {
    title: "Sherwin-Williams Partner",
    desc: "Professional-grade coatings matched to each surface and to our Gulf Coast heat and humidity.",
  },
  {
    title: "Background-Checked Crews",
    desc: "The people in your home are vetted, trained, and respectful of your space. You'll never wonder who's in your house.",
  },
  {
    title: "Locally Owned Since 2020",
    desc: "Based in Sugar Land, not a national franchise. Our reputation is built one Fort Bend County neighbor at a time.",
    href: "/our-story",
  },
  {
    title: `${RATING_VALUE}★ on Google`,
    desc: `${REVIEW_COUNT} Google reviews from homeowners across Sugar Land, Katy, Richmond, Missouri City, and beyond.`,
    href: REVIEW_URL,
    external: true,
  },
];

const crew = [
  { name: "Chris", role: "Lead Painter", src: "/images/crew/team/chris-lead-painter-the-proud-paintbrush.webp" },
  { name: "Leo", role: "Lead Painter", src: "/images/crew/team/leo-painter-the-proud-paintbrush.webp" },
  { name: "Luis", role: "Painter", src: "/images/crew/team/luis-painter-the-proud-paintbrush.webp" },
  { name: "Eddy", role: "Painter", src: "/images/crew/team/eddy-painter-the-proud-paintbrush.webp" },
  { name: "Alex", role: "Painter", src: "/images/crew/team/alex-painter-the-proud-paintbrush.webp" },
];

const faqs = [
  {
    q: "How long does a painting estimate take?",
    a: "Most in-home estimates take about 30–45 minutes depending on the size of your home and how many areas you want included. We walk the project with you, talk through options, and provide a clear, written quote.",
  },
  {
    q: "Is the estimate really free? Am I obligated to anything?",
    a: "Yes, it's free, and there's no obligation. Our goal is to give you a clear plan and an honest price so you can make the right decision for your home, whether or not you choose us.",
  },
  {
    q: "Do I need to be home for the painting estimate?",
    a: "Yes, we recommend it. Being present lets us understand your goals, point out repairs or problem spots together, and tailor recommendations to exactly what you want, which makes the quote more accurate.",
  },
  {
    q: "Do I need to move furniture or prep anything before the estimate?",
    a: "No. You don't need to prepare anything for the estimate itself, just think through your goals, priorities, and any problem areas. Our crew handles all surface protection and preparation once the project begins.",
  },
  {
    q: "What if I need to reschedule?",
    a: `No problem. Just call or text ${PHONE_DISPLAY} and we'll find a time that works better for you.`,
  },
  {
    q: "What paint do you use?",
    a: "We're a professional Sherwin-Williams partner and use their coatings on the vast majority of our projects. We'll recommend a product line based on the surface, how the space is used, and your budget.",
  },
  {
    q: "Do you offer financing?",
    a: "Yes. We partner with Synchrony to offer several financing plans, subject to credit approval. Ask about it at your appointment or see the financing page for details.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Pre-Appointment Painting Checklist",
  description: DESCRIPTION,
  url: PAGE_URL,
};

function SectionEyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-sm font-semibold uppercase tracking-widest mb-3 ${light ? "text-[#7fb0d8]" : "text-[#3A6A96]"}`}>
      {children}
    </p>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className={`w-4 h-4 ${className}`} aria-hidden>
      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ChecklistPage() {
  const reviews = getReviewsForPage({
    authors: ["Steve H.", "Mary C.", "Joshua D. Randall", "Indy Chen", "Catherine Harter", "Megan Scott"],
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <BreadcrumbSchema items={[{ name: "Checklist", path: "/checklist" }]} />

      {/* HERO */}
      <section className="relative w-full min-h-[620px] flex items-center overflow-hidden">
        <Image
          src="/images/crew/estimator-reviewing-exterior-with-painter-sugar-land-tx-the-proud-paintbrush.webp"
          alt="Owner Chris Petkau laughing with a Proud Paintbrush painter while reviewing a home exterior in Sugar Land, TX"
          fill
          sizes="100vw"
          className="object-cover object-[60%_30%]"
          priority
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/70 to-[#111111]/30" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 w-full">
          <div className="max-w-2xl text-white">
            <p className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 text-sm font-semibold mb-6">
              <Check className="text-[#7fb0d8]" />
              Your free estimate is booked
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-5">
              Pre-Appointment Painting Checklist
            </h1>
            <p className="text-lg text-white/85 leading-relaxed mb-8">
              Thank you for choosing The Proud Paintbrush. Here&apos;s what to expect when we arrive, a
              quick checklist to get the most out of your visit, and everything you&apos;ll want to know
              about the team coming to your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#checklist"
                className="inline-block text-center bg-white text-[#1a2e44] hover:bg-[#7fb0d8] font-semibold px-8 py-4 transition-colors"
              >
                Start the Checklist &darr;
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-block text-center border-2 border-white/70 text-white hover:bg-white hover:text-[#1a2e44] font-semibold px-8 py-4 transition-colors"
              >
                Call or Text {PHONE_DISPLAY}
              </a>
            </div>
            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 text-white/85 hover:text-white"
            >
              <span className="text-yellow-400 text-lg tracking-tight" aria-hidden>★★★★★</span>
              <span className="text-sm">
                <strong className="text-white">{RATING_VALUE}</strong> from {REVIEW_COUNT} Google reviews
              </span>
            </a>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* WHAT TO EXPECT AT YOUR APPOINTMENT */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <SectionEyebrow>Your Appointment</SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] mb-3">What Happens at Your Estimate</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our goal isn&apos;t just to hand you a price. It&apos;s to help you build a clear plan for
              your project.
            </p>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {appointmentSteps.map((s, i) => (
              <li key={s.title} className="relative bg-gray-50 border border-gray-200 p-6">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#3A6A96] text-white font-bold mb-4">
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold text-[#111111] mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* THE CHECKLIST */}
      <section id="checklist" className="bg-[#f4f7fa] py-20 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <SectionEyebrow>Before We Arrive</SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] mb-3">Your Pre-Appointment Checklist</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Nothing here is required, and there&apos;s nothing to move or prep. A few minutes thinking
              these through makes your estimate more accurate and more personal.
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {checklist.map((item) => (
              <li key={item.title}>
                <label className="group flex gap-4 h-full bg-white border border-gray-200 p-5 cursor-pointer hover:border-[#3A6A96] has-[:checked]:border-[#3A6A96] has-[:checked]:bg-[#eef4f9] transition-colors">
                  <input type="checkbox" className="peer sr-only" />
                  <span
                    aria-hidden
                    className="mt-0.5 flex-none flex items-center justify-center w-6 h-6 border-2 border-gray-300 text-transparent peer-checked:bg-[#3A6A96] peer-checked:border-[#3A6A96] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#3A6A96] transition-colors"
                  >
                    <Check />
                  </span>
                  <span>
                    <span className="block font-bold text-[#111111] mb-1">{item.title}</span>
                    <span className="block text-sm text-gray-600 leading-relaxed">{item.tip}</span>
                    {item.href && (
                      <Link href={item.href} className="inline-block mt-2 text-sm font-semibold text-[#3A6A96] hover:underline">
                        {item.linkLabel} &rarr;
                      </Link>
                    )}
                  </span>
                </label>
              </li>
            ))}
          </ul>

          <div className="mt-12 bg-[#1a2e44] text-white p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-bold mb-3">Questions Worth Asking Any Painter</h3>
                <p className="text-white/75 leading-relaxed">
                  Whoever you hire, these questions separate the pros from the rest. Ask us every one of
                  them. We&apos;re happy to answer.
                </p>
              </div>
              <ul className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {painterQuestions.map((q) => (
                  <li key={q} className="flex items-start gap-2 text-white/90 text-sm leading-relaxed">
                    <span className="text-[#7fb0d8] font-bold mt-0.5" aria-hidden>?</span>
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* MEET THE OWNER */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-square max-w-md w-full mx-auto overflow-hidden shadow-xl">
            <Image
              src="/images/crew/team/chris-petkau-owner-the-proud-paintbrush.webp"
              alt="Chris Petkau, owner of The Proud Paintbrush in Sugar Land, TX"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
              quality={85}
            />
          </div>
          <div>
            <SectionEyebrow>Who You&apos;re Working With</SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] mb-5">A Local, Owner-Led Company</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              The Proud Paintbrush was founded in 2020 by Chris Petkau, right here in Sugar Land. Chris
              grew up in Vancouver, Canada, learning the value of hard work in his father&apos;s
              concrete business, and moved to the United States in 2007.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              We&apos;re not a national franchise running a template. The company that estimates your
              job is the company that stands behind it, built on three values: care for people,
              attention to detail, and hard work.
            </p>
            <blockquote className="border-l-4 border-[#3A6A96] pl-5 italic text-gray-700 mb-6">
              &ldquo;Chris the owner was prompt with the initial meeting at the specified time,
              corresponded throughout&hellip; and made sure the work scope clearly reflected what I
              wanted done.&rdquo;
              <footer className="not-italic text-sm font-semibold text-[#111111] mt-2">Steve H., Google review</footer>
            </blockquote>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              <Link href="/our-story" className="text-[#3A6A96] hover:underline">Read our story &rarr;</Link>
              <Link href="/core-values" className="text-[#3A6A96] hover:underline">Our core values &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="bg-[#111111] text-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <SectionEyebrow light>Why Homeowners Trust Us</SectionEyebrow>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">What Stands Behind Your Project</h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              You&apos;re inviting people into your home. Here&apos;s exactly what protects you when you
              do.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {credentials.map((c) => {
              const body = (
                <>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#3A6A96] text-white">
                      <Check />
                    </span>
                    <h3 className="text-lg font-bold">{c.title}</h3>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">{c.desc}</p>
                </>
              );
              const cls = "block h-full bg-white/5 border border-white/10 p-6";
              if (!c.href) return <div key={c.title} className={cls}>{body}</div>;
              return c.external ? (
                <a key={c.title} href={c.href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-[#7fb0d8] transition-colors`}>
                  {body}
                </a>
              ) : (
                <Link key={c.title} href={c.href} className={`${cls} hover:border-[#7fb0d8] transition-colors`}>
                  {body}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MEET THE CREW */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-14">
            <div>
              <SectionEyebrow>The People in Your Home</SectionEyebrow>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] mb-5">Meet the Crew</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Every crew member is background-checked and trained in our prep-first process, and
                projects are run by an experienced lead painter who keeps the work on scope and on
                schedule.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We invest in training, systems, and fair pay so we can keep painters who genuinely care
                about craftsmanship, and who treat your home with the same respect they would their
                own.
              </p>
            </div>
            <div className="relative aspect-[3/2] overflow-hidden shadow-xl">
              <Image
                src="/images/crew/painting-crew-team-portrait-sugar-land-tx-the-proud-paintbrush.webp"
                alt="Owner Chris Petkau with Proud Paintbrush painters Eddy and Leo outside a Sugar Land home"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                quality={85}
              />
            </div>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {crew.map((m) => (
              <li key={m.name} className="text-center">
                <div className="relative aspect-square overflow-hidden mb-3 bg-gray-100">
                  <Image
                    src={m.src}
                    alt={`${m.name}, ${m.role.toLowerCase()} at The Proud Paintbrush`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-top"
                  />
                </div>
                <p className="font-bold text-[#111111]">{m.name}</p>
                <p className="text-sm text-gray-500">{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-[#f4f7fa] py-20">
        <ReviewCards
          reviews={reviews}
          heading="What Your Neighbors Say"
          intro={`Real Google reviews from Fort Bend County homeowners. We're rated ${RATING_VALUE}★ across ${REVIEW_COUNT} reviews.`}
          masonry
        />
        <p className="text-center mt-10">
          <a
            href={REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-2 border-[#3A6A96] text-[#3A6A96] hover:bg-[#3A6A96] hover:text-white font-semibold px-8 py-3 transition-colors"
          >
            Read All {REVIEW_COUNT} Google Reviews
          </a>
          <Link href="/testimonials" className="block mt-4 text-sm font-semibold text-[#3A6A96] hover:underline">
            Watch video testimonials &rarr;
          </Link>
        </p>
      </section>

      {/* PROCESS */}
      <ProudProcess />

      {/* PRICING */}
      <section id="pricing" className="bg-white py-20 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto px-4 mb-10">
          <SectionEyebrow>Transparent Pricing</SectionEyebrow>
          <p className="text-gray-600 text-lg">
            Every home is different, so your written estimate is the real number. But you deserve to
            know the ballpark before we arrive, so nothing comes as a surprise.
          </p>
        </div>
        <PriceSummary heading="What Painting Typically Costs" />
        <div className="max-w-4xl mx-auto px-4 mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-gray-50 border border-gray-200 p-6">
            <h3 className="font-bold text-[#111111] mb-2">What moves the price</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Square footage, ceiling height, the amount of repair and prep, color changes, and the
              product line you choose. We&apos;ll show you where your money goes.
            </p>
            <Link href="/budget" className="inline-block mt-3 text-sm font-semibold text-[#3A6A96] hover:underline">
              Budget &amp; pricing guide &rarr;
            </Link>
            <Link
              href="/blog/how-to-read-a-painting-quote-sugar-land"
              className="block mt-2 text-sm font-semibold text-[#3A6A96] hover:underline"
            >
              How to read a painting quote &rarr;
            </Link>
          </div>
          <div className="bg-gray-50 border border-gray-200 p-6">
            <h3 className="font-bold text-[#111111] mb-2">Flexible financing</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              We partner with Synchrony to offer several payment plans, subject to credit approval.
              Checking if you pre-qualify won&apos;t affect your credit score.
            </p>
            <Link href="/financing" className="inline-block mt-3 text-sm font-semibold text-[#3A6A96] hover:underline">
              See financing options &rarr;
            </Link>
          </div>
        </div>
        <p className="max-w-3xl mx-auto px-4 mt-8 text-center text-sm text-gray-500">{PROJECT_MINIMUM_NOTE}</p>
      </section>

      {/* WARRANTY + AFTER */}
      <section className="bg-[#1a2e44] text-white py-20">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <SectionEyebrow light>Peace of Mind</SectionEyebrow>
            <h2 className="text-3xl font-bold mb-4">2 &amp; 5-Year Written Warranty</h2>
            <p className="text-white/80 leading-relaxed mb-4">
              We offer two written workmanship warranty packages: a Standard 2-year and a Premium
              5-year paired with premium coatings. You choose based on your needs and budget, and
              we&apos;ll walk you through both options at your estimate.
            </p>
            <Link href="/warranty" className="font-semibold text-[#7fb0d8] hover:text-white">
              Full warranty details &rarr;
            </Link>
          </div>
          <div>
            <SectionEyebrow light>After You Say Yes</SectionEyebrow>
            <h2 className="text-3xl font-bold mb-4">A Clear Plan, Start to Finish</h2>
            <p className="text-white/80 leading-relaxed mb-4">
              Colors and sheens confirmed before materials are ordered, logistics reviewed the week
              before, daily cleanup, and a final walkthrough together. Once we start, we stay until
              your project is complete.
            </p>
            <Link href="/project-expectations" className="font-semibold text-[#7fb0d8] hover:text-white">
              What to expect during your project &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20">
        <FaqSection heading="Questions Before Your Appointment" faqs={faqs} />
      </section>

      {/* CLOSING */}
      <section className="bg-[#3A6A96] text-white py-16 px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">We Look Forward to Meeting You</h2>
        <p className="text-white/85 text-lg mb-8 max-w-2xl mx-auto">
          Have a question before your appointment, or need to change the time? Just call or text the
          number your confirmation came from, or reach us at {PHONE_DISPLAY}.
        </p>
        <a
          href={`tel:${PHONE_TEL}`}
          className="inline-block border-2 border-white text-white hover:bg-white hover:text-[#3A6A96] font-semibold px-10 py-4 text-lg transition-colors"
        >
          Call or Text {PHONE_DISPLAY}
        </a>
      </section>
    </>
  );
}
