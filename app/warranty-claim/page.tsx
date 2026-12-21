import type { Metadata } from "next";
import Link from "next/link";
import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WARRANTY_INSPECTION_TIME,
  WARRANTY_PDF_PATH,
  WARRANTY_REPLY_TIME,
} from "@/lib/site";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import WebForm, { type WebFormField } from "@/components/WebForm";

const BASE_URL = "https://www.theproudpaintbrush.com";
const TITLE = "Submit a Warranty Claim | The Proud Paintbrush";
const DESCRIPTION = `Report a paint issue covered by our 2 & 5-Year Written Warranty. We reply within ${WARRANTY_REPLY_TIME} and inspect within ${WARRANTY_INSPECTION_TIME}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/warranty-claim` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${BASE_URL}/warranty-claim`, type: "website" },
};

const FIELDS: WebFormField[] = [
  { name: "name", label: "Your name", required: true, autoComplete: "name", half: true },
  { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", half: true },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
  { name: "address", label: "Project address", required: true, autoComplete: "street-address", half: true },
  {
    name: "project_type",
    label: "What did we paint?",
    type: "select",
    required: true,
    options: ["Interior", "Exterior", "Cabinets", "Drywall repair", "Commercial", "Not sure"],
    half: true,
  },
  {
    name: "package",
    label: "Warranty package",
    type: "select",
    required: true,
    options: ["Standard 2-year", "Premium 5-year", "Cabinet 2-year", "Not sure"],
    half: true,
  },
  {
    name: "completed",
    label: "About when was the project finished?",
    placeholder: "e.g. March 2025",
    required: true,
    half: true,
  },
  {
    name: "noticed",
    label: "When did you first notice the issue?",
    placeholder: "e.g. Last week",
    required: true,
    half: true,
  },
  {
    name: "issue",
    label: "What are you seeing, and where?",
    type: "textarea",
    required: true,
    placeholder: "e.g. Paint peeling on the trim above the garage door, about two feet long.",
  },
  {
    name: "access",
    label: "Best days and times for us to come take a look",
    placeholder: "e.g. Weekday mornings",
  },
];

const STEPS = [
  {
    title: "Submit this form",
    body: "Tell us what you're seeing and where. A short description is enough — you don't need to know the cause.",
  },
  {
    title: `We reply within ${WARRANTY_REPLY_TIME}`,
    body: "We'll confirm we received your claim, ask for a couple of photos if they'd help, and set a time to visit.",
  },
  {
    title: `We inspect within ${WARRANTY_INSPECTION_TIME}`,
    body: "We come out, look at the area with you, and explain what we find and whether it falls under your warranty.",
  },
  {
    title: "We make it right",
    body: "For a covered workmanship issue we schedule the repair or touch-up. If it isn't covered, we tell you why in plain language and what we'd recommend.",
  },
];

export default function WarrantyClaimPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Warranty", path: "/warranty" },
          { name: "Submit a Claim", path: "/warranty-claim" },
        ]}
      />
      <section className="bg-[#1a2e44] text-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Submit a Warranty Claim</h1>
          <p className="text-white/85 text-lg max-w-2xl mx-auto">
            Something isn&apos;t holding up the way it should? Tell us. We reply within {WARRANTY_REPLY_TIME} and
            come inspect within {WARRANTY_INSPECTION_TIME}.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-14 px-4">
        <div className="max-w-5xl mx-auto grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-[#1a2e44] mb-4">Tell us what you&apos;re seeing</h2>
            <WebForm
              id="claim"
              subject="WARRANTY CLAIM — theproudpaintbrush.com"
              fields={FIELDS}
              submitLabel="Submit My Warranty Claim"
              successTitle="Claim received — thank you."
              successBody={`We'll reply within ${WARRANTY_REPLY_TIME} to set up your inspection. Photos help: reply to our email with a few shots of the area. Need us sooner? Call ${PHONE_DISPLAY}.`}
            />
            <p className="text-sm text-gray-500 mt-4">
              Prefer to call or email? <a href={`tel:${PHONE_TEL}`} className="text-[#4B83B2] hover:underline">{PHONE_DISPLAY}</a>{" "}
              or <a href={`mailto:${EMAIL}?subject=Warranty%20claim`} className="text-[#4B83B2] hover:underline">{EMAIL}</a>.
            </p>
          </div>

          <aside className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a2e44] mb-4">What happens next</h2>
              <ol className="space-y-4">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="flex gap-3">
                    <span className="flex-none w-7 h-7 rounded-full bg-[#4B83B2] text-white text-sm font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-[#1a2e44]">{s.title}</p>
                      <p className="text-sm text-gray-600">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm mt-6 text-sm text-gray-600 space-y-2">
              <p className="font-semibold text-[#1a2e44]">Not sure if it&apos;s covered?</p>
              <p>
                Submit it anyway — we&apos;ll tell you. You can also check{" "}
                <Link href="/warranty" className="text-[#4B83B2] hover:underline">what the warranty covers</Link> or{" "}
                <a href={WARRANTY_PDF_PATH} className="text-[#4B83B2] hover:underline">download the full written policy (PDF)</a>.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
