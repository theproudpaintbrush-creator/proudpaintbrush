// Records the last commit date of every tracked source file so the sitemap
// can report real "last modified" dates instead of the build time.
// Runs before each build (npm "prebuild"). Writes content/lastmod.generated.json
// (git-ignored). content/lastmod.json is a committed baseline from a full-history
// checkout, used for files whose history isn't available (e.g. shallow clones).
import { execSync } from "node:child_process";
import fs from "node:fs";

const OUT = "content/lastmod.generated.json";
const BASELINE = "content/lastmod.json";
const writeBaseline = process.argv.includes("--baseline");

function git(cmd) {
  return execSync(`git ${cmd}`, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });
}

try {
  let shallow = git("rev-parse --is-shallow-repository").trim() === "true";
  if (shallow) {
    try { git("fetch --unshallow --quiet"); shallow = false; } catch { /* keep partial history */ }
  }
  // Boundary commits of a shallow clone list every file as added; skip them.
  const boundary = new Set(fs.existsSync(".git/shallow") ? fs.readFileSync(".git/shallow", "utf8").split(/\s+/).filter(Boolean) : []);
  const log = git('log --format="@@%H %cI" --name-only -- app content lib components');
  const dates = {};
  let skip = false, date = "";
  for (const line of log.split("\n")) {
    if (line.startsWith("@@")) {
      const [hash, iso] = line.slice(2).split(" ");
      skip = boundary.has(hash);
      date = iso;
    } else if (line && !skip && !(line in dates)) {
      dates[line] = date;
    }
  }
  fs.writeFileSync(writeBaseline ? BASELINE : OUT, JSON.stringify(dates, null, 0) + "\n");
  console.log(`lastmod: ${Object.keys(dates).length} files${shallow ? " (shallow history)" : ""}`);
} catch (e) {
  console.log("lastmod: skipped,", e.message.split("\n")[0]);
  if (!writeBaseline && !fs.existsSync(OUT)) fs.writeFileSync(OUT, "{}\n");
}
