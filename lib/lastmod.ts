import fs from "node:fs";
import path from "node:path";

// Last commit date per source file, from scripts/lastmod.mjs. The generated
// file reflects the current build's git history; the committed baseline fills
// in anything the build couldn't see. The newer date wins.
function load(name: string): Record<string, string> {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", name), "utf8"));
  } catch {
    return {};
  }
}

let dates: Record<string, string> | null = null;

/** Latest change date across the given repo-relative files, or undefined if unknown. */
export function lastModified(...files: string[]): Date | undefined {
  if (!dates) {
    const base = load("lastmod.json");
    const gen = load("lastmod.generated.json");
    dates = { ...base };
    for (const [f, d] of Object.entries(gen)) if (!dates[f] || d > dates[f]) dates[f] = d;
  }
  const found = files.map((f) => dates![f]).filter(Boolean).sort();
  return found.length ? new Date(found[found.length - 1]) : undefined;
}
