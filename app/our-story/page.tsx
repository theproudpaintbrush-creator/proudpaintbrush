import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BOOKING_URL } from "@/lib/site";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Our Story | The Proud Paintbrush Sugar Land",
  description:
    "The story behind The Proud Paintbrush — a family business founded by Chris Petkau in Sugar Land, TX. Built on faith, perseverance, and pride in every home.",
  alternates: { canonical: "https://www.theproudpaintbrush.com/our-story" },
  openGraph: {
    title: "Our Story | The Proud Paintbrush Sugar Land",
    description:
      "The story behind The Proud Paintbrush — a family business founded by Chris Petkau in Sugar Land, TX. Built on faith, perseverance, and pride in every home.",
    url: "https://www.theproudpaintbrush.com/our-story",
    type: "website",
    images: [{ url: "https://www.theproudpaintbrush.com/images/petkau-family-live-oak-banner-sugar-land-house-painters.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story | The Proud Paintbrush Sugar Land",
    description: "The family story behind The Proud Paintbrush in Sugar Land, TX.",
    images: ["https://www.theproudpaintbrush.com/images/petkau-family-live-oak-banner-sugar-land-house-painters.jpg"],
  },
};
const BASE_URL = "https://www.theproudpaintbrush.com";

// Founder entity, resolved by the same @id the LocalBusiness `founder` and the
// blog author attributions point to, so Chris Petkau is one entity sitewide.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${BASE_URL}/our-story#chris-petkau`,
  name: "Chris Petkau",
  jobTitle: "Founder & Owner",
  worksFor: { "@id": `${BASE_URL}/#business` },
  homeLocation: { "@type": "Place", name: "Sugar Land, TX" },
  birthPlace: { "@type": "Place", name: "Vancouver, Canada" },
  url: `${BASE_URL}/our-story`,
  description:
    "Chris Petkau is the founder and owner of The Proud Paintbrush, a locally owned painting company serving Sugar Land and Fort Bend County since 2020.",
};

function WaveDown({ from, to }: { from: string; to: string }) {
  return (
    <div className={`${from} -mb-1`}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 block">
        <path d="M0,0 C360,80 1080,80 1440,0 L1440,80 L0,80 Z" fill={to} />
      </svg>
    </div>
  );
}

function WaveUp({ from, to }: { from: string; to: string }) {
  return (
    <div className={`${from} -mt-1`}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 block">
        <path d="M0,80 C360,0 1080,0 1440,80 L1440,0 L0,0 Z" fill={to} />
      </svg>
    </div>
  );
}

const whatSetsUsApart = [
  "The job isn't done when the paint dries. Most painters think the job ends when the work is complete. We think it's done when you aren't just satisfied but a raving fan. If we didn't create that experience, we did something wrong.",
  "We never rush. Even when we're behind schedule, we take the time to do it right.",
  "We care about the outcome. We run the company this way because we care about the success of your project and how you feel when it's finished.",
  "We grow our people. Every week we look for ways to train our crew, including the Painting Contractors Association (PCA) training modules, so the people in your home keep getting better and see a future here.",
  "Pride is about dignity. We want you to have a result you're proud of, and a company you're proud to tell your friends about. Pride isn't ego. It's about dignity and self-worth, and that ties deeply to my Christian faith.",
];

const visionList = [
  "Become the largest painting company in Fort Bend County, without a single shortcut to get there.",
  "Grow by staying true to our core values, not by changing them.",
  'Beautify the community through "Paint It Forward", one neighbor at a time.',
];

const coreValuesList = [
  "Caring for Our Customers – Painters think it's about paint. It's about people.",
  "Attention to Detail – Clean lines, smooth finishes, and a home left cleaner than we found it.",
  "Hard Work, No Shortcuts – We show up ready to give our best, and we never rush the work.",
];

const faqs = [
  {
    question: "Who owns The Proud Paintbrush?",
    answer:
      "Chris Petkau, who founded the company in Sugar Land in 2020. Chris grew up on his dad's construction job sites and worked every position in a restaurant, from dishwasher to manager, before building The Proud Paintbrush with his wife, Sarah.",
  },
  {
    question: "What makes your painting company different?",
    answer:
      "Most painters think the job is about paint. We think it's about people. The job isn't done until you're not just satisfied but a raving fan, and we never rush the work to stay on schedule.",
  },
  {
    question: "How do you train your painters?",
    answer:
      "We train our crew every week and use the Painting Contractors Association (PCA) training modules. Leo has been with us for four years and Chris, our other lead painter, for two.",
  },
  {
    question: "Do you only serve Sugar Land?",
    answer:
      "No. We are based in Sugar Land and serve Missouri City, Katy, Richmond, Fulshear, Rosenberg, West Houston, and Southwest Houston.",
  },
  {
    question: "Do you offer free estimates?",
    answer: "Yes. Every project starts with a free walkthrough and a written estimate.",
  },
];

export default function OurStoryPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Our Story", path: "/our-story" }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      {/* HERO */}
      <section className="relative w-full h-[90vh] min-h-[560px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/petkau-family-live-oak-banner-sugar-land-house-painters.jpg"
          alt="Chris and Sarah Petkau with sons Isaac and Samuel under a live oak in Sugar Land, TX — the family behind The Proud Paintbrush"
          fill
          sizes="100vw"
          className="object-cover object-[center_70%]"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
            Our Story – The Proud Paintbrush in Sugar Land, TX
          </h1>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border-2 border-white text-white hover:bg-white hover:text-[#3A6A96] font-semibold px-10 py-4 text-lg transition-colors"
          >
            Schedule Your Free Estimate
          </a>
        </div>
      </section>

      {/* ORIGIN STORY */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] mb-6">
                Built From Scratch, the Hard Way
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                I grew up in Vancouver, Canada, on construction sites. I was on my dad&apos;s job site at 12 years old and worked every summer of high school. I also worked every position a restaurant has: dishwasher, cook, bartender and manager. That is where I learned customer service.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                In 2007 I moved to Charlotte, North Carolina, to go to Bible school, where I met my wife, Sarah.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                In February 2020, Sarah and I moved to Houston to start a different business. A few weeks later COVID hit, and the rug was pulled out from under us. We pivoted into kitchen renovations, and from there into painting. Falling into painting was something of an accident, but I&apos;m a natural entrepreneur and I love the process of building a business. Painting became my passion, and I can&apos;t imagine doing anything else.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                That same year, we found out we were facing infertility and began the long road through IVF. We had no money and no family nearby to help. We just figured it out. For the first three years I worked 80-hour weeks, knocking on doors and doing whatever it took. It was a real grind.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today Sarah and I are proud parents to our two sons, Isaac and Samuel, and the company I built one door at a time has grown into a multi-crew team serving Sugar Land and Fort Bend County.<br /><br /><strong className="text-[#111111]">&mdash; Chris Petkau, Founder &amp; Owner</strong>
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="relative h-96 lg:h-[400px] overflow-hidden">
                <Image
                  src="/images/chris-petkau-couple-portrait-sugar-land-painting-contractor.jpg"
                  alt="Chris and Sarah Petkau, founders of The Proud Paintbrush painting company in Sugar Land, TX"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 576px"
                  className="object-cover object-[center_35%]"
                  quality={90}
                />
              </div>
              <div className="relative h-96 lg:h-[400px] overflow-hidden">
                <Image
                  src="/images/chris-petkau-with-sons-proud-paintbrush-sugar-land.jpg"
                  alt="Chris Petkau, owner of The Proud Paintbrush, with his sons Isaac and Samuel in Sugar Land, TX"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 576px"
                  className="object-cover object-[center_45%]"
                  quality={90}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT SETS US APART */}
      <WaveUp from="bg-white" to="#111111" />
      <section className="bg-[#111111] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-10 items-center">
          <div className="relative h-96 md:h-[480px] overflow-hidden">
            <Image
              src="/images/petkau-family-oak-tree-portrait-sugar-land-texas.jpg"
              alt="The Petkau family portrait under an oak tree in Sugar Land, Texas — owners of The Proud Paintbrush"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover object-[center_55%]"
              quality={90}
            />
          </div>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-10">Painters Think It&apos;s About Paint. It&apos;s About People.</h2>
            <ul className="space-y-4">
              {whatSetsUsApart.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[#3A6A96] font-bold text-lg mt-0.5">✓</span>
                  <span className="text-white/80 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <WaveDown from="bg-[#111111]" to="#ffffff" />

      {/* WHY WE DO IT */}
      <section className="bg-white py-20">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] mb-6">The Smile Is Why We Do This</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            My favorite project this year was Amy&apos;s kitchen in Cinco Ranch. It was more than fifteen
            years old and showing every one of them. When we finished, she told me:
          </p>
          <blockquote className="border-l-4 border-[#3A6A96] pl-5 my-6 text-xl text-[#111111] italic">
            &ldquo;I had no idea something as small as paint could be so big. Now I just walk into my kitchen
            and smile.&rdquo;
          </blockquote>
          <p className="text-gray-600 leading-relaxed mb-10">
            That smile is why we do what we do, and it&apos;s an amazing thing to be part of with people every
            day. Read <Link href="/blog/cabinet-trim-refresh-cinco-ranch-katy-case-study" className="text-[#3A6A96] font-medium hover:underline">the story of Amy&apos;s kitchen</Link>.
          </p>
          <h3 className="text-2xl font-bold text-[#111111] mb-4">How Paint It Forward Started</h3>
          <p className="text-gray-600 leading-relaxed mb-4">
            My wife saw on Facebook that Joanne, an elderly woman nearby, needed food and couldn&apos;t leave
            her house, so Sarah started baking her fresh bread. When I dropped it off, I knew Joanne was
            the right person for our first Paint It Forward project. In 2025 we repaired her failing fascia and
            damaged gate and repainted her whole exterior.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our 2026 project came through Keith Scruggs of the{" "}
            <a href="https://www.bonafoundation.org/" target="_blank" rel="noopener" className="text-[#3A6A96] font-medium hover:underline">BONA Foundation</a>,
            who introduced me to Gayle. She also lives alone, with no one to help her. See both homes on our{" "}
            <Link href="/paint-it-forward" className="text-[#3A6A96] font-medium hover:underline">Paint It Forward</Link> page.
          </p>
        </div>
      </section>

      {/* VISION + VALUES */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-[#111111] mb-6">
                Our Vision: Where We&apos;re Going
              </h2>
              <ul className="space-y-3">
                {visionList.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#3A6A96] font-bold mt-0.5">→</span>
                    <span className="text-gray-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#111111] mb-6">Our Core Values</h2>
              <ul className="space-y-3">
                {coreValuesList.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#3A6A96] font-bold mt-0.5">→</span>
                    <span className="text-gray-600 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PHOTO ROW */}
      <section className="bg-white pb-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { src: "/images/petkau-family-walking-meadow-sugar-land-tx.jpg", alt: "The Petkau family walking through a meadow in Sugar Land, TX" },
              { src: "/images/petkau-boys-live-oak-family-owned-painting-company.jpg", alt: "Isaac and Samuel Petkau under a live oak — the family behind a family-owned painting company" },
              { src: "/images/petkau-brothers-oak-tree-sugar-land-texas-painting-company.jpg", alt: "The Petkau brothers by an oak tree in Sugar Land, Texas" },
              { src: "/images/petkau-son-oak-tree-family-owned-painters-sugar-land.jpg", alt: "Petkau son at an oak tree — the next generation of The Proud Paintbrush, family-owned painters in Sugar Land" },
            ].map((img) => (
              <div key={img.src} className="relative h-64 sm:h-80 overflow-hidden">
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover object-[center_60%]" quality={90} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET THE CREW */}
      <section className="bg-white pb-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111111] mb-4 text-center">Meet the Crew</h2>
          <p className="text-gray-600 text-lg text-center max-w-2xl mx-auto mb-12">
            The people behind The Proud Paintbrush, and the faces you&apos;ll see at your home.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
            {[
              { slug: "chris-petkau-owner", name: "Chris Petkau", role: "Owner" },
              { slug: "chris-lead-painter", name: "Chris", role: "Lead Painter · 2 years" },
              { slug: "leo-painter", name: "Leo", role: "Lead Painter · 4 years" },
              { slug: "luis-painter", name: "Luis", role: "Painter" },
              { slug: "eddy-painter", name: "Eddy", role: "Painter" },
              { slug: "alex-painter", name: "Alex", role: "Painter" },
            ].map((p) => (
              <div key={p.slug} className="text-center">
                <div className="relative aspect-square overflow-hidden rounded-xl shadow-md mb-4">
                  <Image
                    src={`/images/crew/team/${p.slug}-the-proud-paintbrush.webp`}
                    alt={`${p.name}, ${p.role} at The Proud Paintbrush`}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <p className="font-bold text-[#111111] text-lg">{p.name}</p>
                <p className="text-[#3A6A96] text-sm font-medium">{p.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="bg-[#f8f9fa] py-20">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#111111] mb-10 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-gray-200 pb-6">
                <p className="font-semibold text-[#111111] mb-2">{faq.question}</p>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BLUE CTA */}
      <WaveUp from="bg-[#f8f9fa]" to="#3A6A96" />
      <section className="bg-[#3A6A96] text-white py-16 px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          See How We Approach Every Project
        </h2>
        <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
          From prep to final walkthrough — discover the process that sets The Proud Paintbrush apart.
        </p>
        <Link
          href="/interior-painting"
          className="inline-block border-2 border-white text-white hover:bg-white hover:text-[#3A6A96] font-semibold px-10 py-4 text-lg transition-colors"
        >
          See How We Approach Every Project
        </Link>
      </section>
      <WaveDown from="bg-[#3A6A96]" to="#ffffff" />
      <div className="bg-white h-4" />
    </>
  );
}
