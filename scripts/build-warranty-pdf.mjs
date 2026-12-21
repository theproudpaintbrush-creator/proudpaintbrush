// Renders /warranty-policy to the downloadable PDF linked from /warranty.
// Usage: `npm run build && npx next start -p 3123` in one shell, then
//        `node scripts/build-warranty-pdf.mjs [baseUrl]` in another.
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const base = process.argv[2] || "http://localhost:3123";
const out = "public/downloads/the-proud-paintbrush-warranty-policy.pdf";

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`${base}/warranty-policy`, { waitUntil: "networkidle" });
await page.emulateMedia({ media: "print" });
await page.pdf({ path: out, format: "Letter", printBackground: true, margin: { top: "0.6in", bottom: "0.6in", left: "0.6in", right: "0.6in" } });
await browser.close();
console.log(`wrote ${out}`);
