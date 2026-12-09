// Tells Bing (and other IndexNow search engines) which pages changed, so new
// and updated pages get recrawled in days instead of weeks. ChatGPT and
// Copilot search lean on Bing's index.
//
// Runs after production builds on Vercel (npm "postbuild"). It compares the
// freshly built sitemap with the one still live on the site and submits only
// new or changed URLs. Never fails the build.
//   node scripts/indexnow.mjs          -> only on Vercel production builds
//   node scripts/indexnow.mjs --all    -> submit every URL in the live sitemap now
import fs from "node:fs";

const HOST = "www.theproudpaintbrush.com";
const KEY = "17b1d59b0665166994f11a5a5dc586d6"; // also served at /17b1d59b0665166994f11a5a5dc586d6.txt (public/)
const BUILT = ".next/server/app/sitemap.xml.body";

const parse = (xml) =>
  new Map([...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => [
    (u.match(/<loc>(.*?)<\/loc>/) || [])[1],
    (u.match(/<lastmod>(.*?)<\/lastmod>/) || [])[1] || "",
  ]).filter(([loc]) => loc));

async function get(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error(`${url} -> ${r.status}`);
  return r.text();
}

async function main() {
  const all = process.argv.includes("--all");
  if (!all && process.env.VERCEL_ENV !== "production") return console.log("indexnow: skipped (not a production build)");

  let urls;
  const live = parse(await get(`https://${HOST}/sitemap.xml`).catch(() => ""));
  if (all) {
    urls = [...live.keys()];
  } else {
    const built = parse(fs.readFileSync(BUILT, "utf8"));
    urls = [...built].filter(([loc, lm]) => !live.has(loc) || live.get(loc) !== lm).map(([loc]) => loc);
  }
  if (urls.length === 0) return console.log("indexnow: no changed URLs");

  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
    signal: AbortSignal.timeout(15000),
  });
  console.log(`indexnow: submitted ${urls.length} URL(s) -> HTTP ${r.status}`);
}

main().catch((e) => console.log("indexnow: skipped,", e.message));
