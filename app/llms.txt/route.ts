import fs from "node:fs";
import path from "node:path";
import { getAllProjects } from "@/lib/projects";
import { SITE_URL, fillSiteTokens } from "@/lib/site";

// llms.txt is built from content/llms.md so the case-study list stays in
// step with content/projects automatically.
export const dynamic = "force-static";

function caseStudies(): string {
  const projects = getAllProjects().filter((p) => p.summary);
  if (projects.length === 0) return "";
  const lines = projects.map((p) => {
    const fact = (label: string) => p.facts?.find((f) => f.label === label)?.value;
    const meta = [`${p.neighborhood}, ${p.city}`, `completed ${p.completed}`, fact("Timeline"), fact("Typical investment")]
      .filter(Boolean)
      .join(" · ");
    return `- [${p.h1}](${SITE_URL}/projects/${p.slug}): ${meta}. ${p.summary}`;
  });
  return `## Case studies\n\n${lines.join("\n")}\n`;
}

export function GET() {
  const template = fs.readFileSync(path.join(process.cwd(), "content", "llms.md"), "utf8");
  const body = fillSiteTokens(template).replace(/\{\{CASE_STUDIES\}\}\r?\n/, caseStudies());
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
