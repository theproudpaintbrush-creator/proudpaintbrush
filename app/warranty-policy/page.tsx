import type { Metadata } from "next";
import Link from "next/link";
import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_URL,
  WARRANTY_INSPECTION_TIME,
  WARRANTY_PDF_PATH,
  WARRANTY_REPLY_TIME,
} from "@/lib/site";
import PrintButton from "@/components/PrintButton";

// The formal, printable written warranty policy. The PDF at WARRANTY_PDF_PATH is
// rendered from this page by scripts/build-warranty-pdf.mjs — re-run it after
// any change here. Terms must match content/pages/warranty.json (the marketing
// version of the same policy).
//
// noindex: /warranty is the page meant to rank; this is the document version.

const EFFECTIVE = "December 2026";

export const metadata: Metadata = {
  title: "Written Warranty Policy | The Proud Paintbrush",
  description: "The full written 2 & 5-Year Written Warranty policy from The Proud Paintbrush: coverage, exclusions, cabinet terms and how to file a claim.",
  alternates: { canonical: `${SITE_URL}/warranty-policy` },
  robots: { index: false, follow: true },
};

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="mb-7 break-inside-avoid-page">
      <h2 className="text-lg font-bold text-[#1a2e44] mb-2">
        {n}. {title}
      </h2>
      <div className="text-gray-700 space-y-2 leading-relaxed">{children}</div>
    </section>
  );
}

export default function WarrantyPolicyPage() {
  return (
    <>
      {/* Print / PDF: show only the document, not the site chrome. */}
      <style>{`@media print {
        body > :not(#main-content) { display: none !important; }
        .no-print { display: none !important; }
        .policy-doc { box-shadow: none !important; border: 0 !important; padding: 0 !important; }
        @page { margin: 0.7in; }
      }`}</style>

      <div className="bg-gray-50 py-10 px-4 print:bg-white print:p-0">
        <div className="no-print max-w-3xl mx-auto mb-4 flex flex-wrap gap-3 justify-between items-center text-sm">
          <Link href="/warranty" className="text-[#4B83B2] hover:underline">&larr; Back to warranty overview</Link>
          <div className="flex gap-3">
            <a
              href={WARRANTY_PDF_PATH}
              download
              className="bg-[#4B83B2] hover:bg-[#1a2e44] text-white font-semibold px-4 py-2 rounded-md transition-colors"
            >
              Download PDF
            </a>
            <PrintButton />
          </div>
        </div>

        <article className="policy-doc max-w-3xl mx-auto bg-white border border-gray-200 rounded-lg shadow-sm p-8 sm:p-12">
          <header className="border-b border-gray-200 pb-6 mb-8">
            <p className="text-sm font-semibold tracking-wide text-[#4B83B2] uppercase">The Proud Paintbrush</p>
            <h1 className="text-3xl font-bold text-[#1a2e44] mt-1">Written Warranty Policy</h1>
            <p className="text-gray-600 mt-2">2 &amp; 5-Year Written Warranty &middot; Effective {EFFECTIVE}</p>
            <p className="text-sm text-gray-500 mt-1">
              Sugar Land, TX 77498 &middot; {PHONE_DISPLAY} &middot; {EMAIL} &middot; theproudpaintbrush.com
            </p>
          </header>

          <Section n={1} title="Who this covers">
            <p>
              This warranty covers residential and commercial painting projects completed by The Proud Paintbrush
              (&ldquo;we&rdquo;) for the customer named on the project estimate (&ldquo;you&rdquo;), at the project
              address. It applies only when The Proud Paintbrush supplies the paint. It covers work performed by our
              employees and by our subcontractors alike; we stand behind all of it directly.
            </p>
          </Section>

          <Section n={2} title="Warranty packages">
            <p>You choose one package for your project. Your estimate shows which one applies.</p>
            <table className="w-full text-sm border border-gray-200 mt-2">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-2 border-b border-gray-200"></th>
                  <th className="text-left p-2 border-b border-gray-200">Standard</th>
                  <th className="text-left p-2 border-b border-gray-200">Premium</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2 border-b border-gray-100 font-medium">Workmanship coverage</td>
                  <td className="p-2 border-b border-gray-100">2 years</td>
                  <td className="p-2 border-b border-gray-100">5 years</td>
                </tr>
                <tr>
                  <td className="p-2 border-b border-gray-100 font-medium">Preparation</td>
                  <td className="p-2 border-b border-gray-100">Professional preparation</td>
                  <td className="p-2 border-b border-gray-100">Premium prep standards</td>
                </tr>
                <tr>
                  <td className="p-2 border-b border-gray-100 font-medium">Paint</td>
                  <td className="p-2 border-b border-gray-100">Durable coatings</td>
                  <td className="p-2 border-b border-gray-100">Upgraded paint system</td>
                </tr>
                <tr>
                  <td className="p-2 font-medium">Touch-up support</td>
                  <td className="p-2">For qualifying workmanship concerns</td>
                  <td className="p-2">Throughout the 5-year period</td>
                </tr>
              </tbody>
            </table>
          </Section>

          <Section n={3} title="What is covered">
            <p>We stand behind our work against these workmanship problems that appear during your coverage period:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Peeling caused by improper preparation</li>
              <li>Adhesion failure related to workmanship</li>
              <li>Blistering caused by application error</li>
              <li>Premature coating failure due to installation defects</li>
              <li>Touch-ups for qualifying workmanship concerns</li>
            </ul>
          </Section>

          <Section n={4} title="What is not covered">
            <p>This is a workmanship warranty. It does not cover problems that start somewhere other than our work:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Structural movement or settling</li>
              <li>Water intrusion, leaks, and roof or plumbing failures</li>
              <li>Mold or moisture coming from behind the surface</li>
              <li>Normal wear and tear, physical damage or abuse</li>
              <li>Fading from long-term UV exposure</li>
              <li>Manufacturer product defects</li>
              <li>Surfaces previously coated improperly by others</li>
              <li>Projects where the homeowner supplied the paint</li>
            </ul>
          </Section>

          <Section n={5} title="Cabinets">
            <p>
              Cabinets take far more daily wear than walls: hands, kitchen oils, moisture, cleaning products and bumps
              around handles and edges. Cabinet painting carries its own 2-year warranty, with terms based on the
              products and conditions involved, which we explain on your estimate.
            </p>
          </Section>

          <Section n={6} title="How to file a claim">
            <ol className="list-decimal pl-6 space-y-1">
              <li>
                Submit a claim at {SITE_URL.replace("https://", "")}/warranty-claim, call {PHONE_DISPLAY}, or email {EMAIL}.
                Describe what you&apos;re seeing and where.
              </li>
              <li>We inspect the area and explain what we find and whether it falls under your warranty.</li>
              <li>For a covered workmanship issue, we schedule the repair or touch-up.</li>
            </ol>
          </Section>

          <Section n={7} title="Our response-time commitment">
            <p>
              We reply to every warranty claim within <strong>{WARRANTY_REPLY_TIME}</strong> and inspect the area
              within <strong>{WARRANTY_INSPECTION_TIME}</strong> of your claim, at a time that works for you.
            </p>
          </Section>

          <Section n={8} title="Insurance">
            <p>
              The Proud Paintbrush is Fully Insured &middot; $1M Liability. Our employees are covered under our policy.
              Every subcontractor must carry their own general liability insurance and give us a current certificate
              before starting work. A copy of our certificate of insurance is available on request.
            </p>
          </Section>

          <footer className="border-t border-gray-200 pt-6 mt-10 text-sm text-gray-500">
            <p>
              Questions about this policy? Call <a href={`tel:${PHONE_TEL}`} className="text-[#4B83B2]">{PHONE_DISPLAY}</a>{" "}
              or email <a href={`mailto:${EMAIL}`} className="text-[#4B83B2]">{EMAIL}</a>. We go over these terms with
              you before work begins.
            </p>
          </footer>
        </article>
      </div>
    </>
  );
}
