// Single source of truth for cross-cutting site constants. Importing from here
// (instead of re-declaring a `const BOOKING_URL` in each file) means a value can
// be swapped in ONE place when an external dependency changes (DNS, GBP, etc.).
//
// Brand facts that govern copy live in /content/brand-facts.md.

export const SITE_URL = "https://www.theproudpaintbrush.com";

// Online booking (Routemize). Change ONLY this constant when the link changes —
// every CTA site-wide picks it up.
export const BOOKING_URL = "https://theproudpaintbrush.routemize.com/e/sales-appointment-copy";

// The Routemize form page already renders chrome-free (no site header/nav), so
// the embed iframe just points at the same URL as the plain link.
export const BOOKING_EMBED_URL = BOOKING_URL;

// Routemize's conversational booking flow, used by the floating chat bubble
// (components/ChatWidget.tsx). The conversion variant skips the intro screen
// and drops straight into the first qualifying question.
export const CHATBOT_URL = "https://theproudpaintbrush.routemize.com/chatbot/sales-appointment-copy?variant=conversion";

// Direct Google reviews URL — the canonical g.page link used by the testimonials
// and contact pages. Standardized here so every review CTA is redirect-free
// (the old share.google short link 302-redirected).
export const REVIEW_URL = "https://g.page/r/CaafH5ZU7h7cEBM/review";

// Phone — display form for humans, tel: form for the href.
export const PHONE_DISPLAY = "(832) 605-0493";
export const PHONE_TEL = "+18326050493";

export const EMAIL = "sales@theproudpaintbrush.com";

// Published warranty-claim response commitment. Shown on /warranty,
// /warranty-claim and /warranty-policy (and the PDF) — change it here only.
export const WARRANTY_REPLY_TIME = "1 business day";
export const WARRANTY_INSPECTION_TIME = "7 days";

// Downloadable copy of the written warranty policy. Regenerate after editing
// app/warranty-policy/page.tsx: `node scripts/build-warranty-pdf.mjs` (needs `next start` running).
export const WARRANTY_PDF_PATH = "/downloads/the-proud-paintbrush-warranty-policy.pdf";

// Standalone-project minimum policy, shown on the contact and booking pages.
// The same wording also lives in the FAQ page, services page, and drywall
// pricing page — update all of them together if the minimum changes.
export const PROJECT_MINIMUM_NOTE =
  "Most of our projects are full interior or exterior repaints. For standalone drywall repair, door refinishing, fence staining, and smaller exterior projects, our minimum is $1,950. Already planning a repaint? We'll add drywall repairs, your front door, or your fence for a fraction of the standalone cost.";

// Web3Forms access key for the /contact lead form. Create a free key (tied to
// the inbox you want leads in) at https://web3forms.com — it's safe to commit
// (it only authorizes sending TO your email; spam-protected). The lead form on
// /contact stays hidden until this is set to a real key.
// TODO(web3forms): paste the access key from web3forms.com here.
export const WEB3FORMS_ACCESS_KEY = "3e961faa-6e6b-4ef0-adaf-4b8f1aa434c3";

// Review aggregate. 4.9★ rating, 143 reviews (main Google Business Profile, Dec 2026); the count is the live GBP
// total (larger than the attributable reviews kept in content/reviews.json).
// Update REVIEW_COUNT when the GBP total changes.
export const RATING_VALUE = "4.9";
export const REVIEW_COUNT = 143;

// Content JSON (pages, blog posts, services, hubs) can write {{RATING}} and
// {{REVIEW_COUNT}} instead of hardcoding the numbers; the loaders fill them in
// from the two constants above, so updating them updates every page.
export function fillSiteTokens(text: string): string {
  return text.replaceAll("{{RATING}}", RATING_VALUE).replaceAll("{{REVIEW_COUNT}}", String(REVIEW_COUNT));
}
