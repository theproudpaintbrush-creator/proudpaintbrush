import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import WebForm, { type WebFormField } from "@/components/WebForm";

const BASE_URL = "https://www.theproudpaintbrush.com";
const TITLE = "Certificate of Insurance & Crew Insurance Requirements | The Proud Paintbrush";
const DESCRIPTION =
  "Request our certificate of insurance (Fully Insured · $1M Liability) and see the insurance we require of every employee and subcontractor who works on your home.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/certificate-of-insurance` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${BASE_URL}/certificate-of-insurance`, type: "website" },
};

const FIELDS: WebFormField[] = [
  { name: "name", label: "Your name", required: true, autoComplete: "name", half: true },
  { name: "email", label: "Email to send the certificate to", type: "email", required: true, autoComplete: "email", half: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", half: true },
  {
    name: "requester_type",
    label: "I'm requesting as a",
    type: "select",
    required: true,
    options: ["Homeowner", "HOA / property manager", "Commercial client", "General contractor", "Other"],
    half: true,
  },
  { name: "project_address", label: "Project address", autoComplete: "street-address" },
  {
    name: "certificate_holder",
    label: "Certificate holder or additional insured (if needed)",
    type: "textarea",
    placeholder: "Legal name and mailing address exactly as it should appear on the certificate",
    hint: "HOAs, property managers and commercial clients often need their name listed. Leave blank if you just want a copy.",
  },
];

// Insurance requirements by who is doing the work. Keep in sync with the
// "Who Works on Your Home" section of content/pages/credentials.json.
const REQUIREMENTS = [
  {
    who: "Our employees",
    items: [
      "Covered under The Proud Paintbrush's own general liability policy ($1,000,000 limit) while working on your project.",
      "Background-checked before they work in a customer's home.",
    ],
  },
  {
    who: "Our subcontractors",
    items: [
      "Must carry their own active general liability insurance.",
      "Must give us a current certificate of insurance before starting any job, and a new one whenever their policy renews.",
      "No current certificate on file means they don't work on your home.",
      "Work to the same prep standards, and their work is backed by the same 2 & 5-Year Written Warranty, which we stand behind directly.",
    ],
  },
];

export default function CertificateOfInsurancePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Credentials", path: "/credentials" },
          { name: "Certificate of Insurance", path: "/certificate-of-insurance" },
        ]}
      />
      <section className="bg-[#1a2e44] text-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Certificate of Insurance</h1>
          <p className="text-white/85 text-lg max-w-2xl mx-auto">
            Fully Insured &middot; $1M Liability. Request a copy of our certificate below, and see exactly what we
            require of everyone who works on your home.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-14 px-4">
        <div className="max-w-5xl mx-auto grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-bold text-[#1a2e44] mb-2">Request our certificate</h2>
            <p className="text-gray-600 mb-4">
              We&apos;ll email a current certificate of insurance, usually within one business day. If your HOA or
              property manager needs to be named on it, include their details.
            </p>
            <WebForm
              id="coi"
              subject="CERTIFICATE OF INSURANCE REQUEST — theproudpaintbrush.com"
              fields={FIELDS}
              submitLabel="Request Certificate of Insurance"
              successTitle="Request received."
              successBody={`We'll email your certificate of insurance shortly. Questions? Call ${PHONE_DISPLAY}.`}
            />
            <p className="text-sm text-gray-500 mt-4">
              Or call <a href={`tel:${PHONE_TEL}`} className="text-[#4B83B2] hover:underline">{PHONE_DISPLAY}</a> /
              email <a href={`mailto:${EMAIL}?subject=Certificate%20of%20insurance%20request`} className="text-[#4B83B2] hover:underline">{EMAIL}</a>.
            </p>
          </div>

          <aside className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a2e44] mb-1">Who works on your home</h2>
              <p className="text-sm text-gray-600 mb-4">
                Our projects are painted by our own crew and by trusted subcontractors. Here&apos;s what we require of each.
              </p>
              {REQUIREMENTS.map((r) => (
                <div key={r.who} className="mb-4 last:mb-0">
                  <h3 className="font-semibold text-[#1a2e44] mb-2">{r.who}</h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                    {r.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm text-sm text-gray-600">
              <p className="font-semibold text-[#1a2e44] mb-1">A note on licensing</p>
              <p>
                Texas does not issue or require a state license for residential painting contractors. What protects
                you is real insurance and a written warranty.{" "}
                <Link href="/credentials" className="text-[#4B83B2] hover:underline">See all our credentials</Link>.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
