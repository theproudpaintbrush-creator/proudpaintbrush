// Builds CASE-STUDY-QUESTIONS.md from the open items in each draft's _draft.todo.
// Run: node scripts/case-study-questions.mjs
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "content", "project-drafts");
const STANDARD = [/^Add 2–6 before\/after photos/, /^Confirm the customer is OK being named/];
const drafts = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()
  .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf-8")));

let out = `# Case study questions\n\nGenerated from \`content/project-drafts/\` by \`node scripts/case-study-questions.mjs\`. Don't edit by hand: answer a question and Claude updates the draft, then regenerates this file.\n\n`;
out += `Every draft also needs: **2–6 before/after photos** and the **customer's OK** to be named by first name + neighborhood.\n\n`;
out += `| # | Draft | Location | Specific questions |\n|---|---|---|---|\n`;
drafts.forEach((d, i) => {
  const qs = d._draft.todo.filter((t) => !STANDARD.some((r) => r.test(t)));
  out += `| ${i + 1} | [${d.h1}](#${d.slug}) | ${d.city.startsWith(d.neighborhood) ? d.city : `${d.neighborhood}, ${d.city}`} | ${qs.length} |\n`;
});
for (const d of drafts) {
  const qs = d._draft.todo.filter((t) => !STANDARD.some((r) => r.test(t)));
  out += `\n## ${d.slug}\n**${d.h1}**\n\nSources: ${d._draft.sources.join("; ")}\n\n`;
  out += `- [ ] Photos (2–6 before/after)\n- [ ] Customer OK to be named\n`;
  for (const q of qs) out += `- [ ] ${q}\n`;
}
fs.writeFileSync("CASE-STUDY-QUESTIONS.md", out);
console.log(`${drafts.length} drafts written to CASE-STUDY-QUESTIONS.md`);
