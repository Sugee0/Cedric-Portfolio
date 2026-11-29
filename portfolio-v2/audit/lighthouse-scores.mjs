import { readFileSync } from "node:fs";
const thresholds = { performance: .90, accessibility: .95, "best-practices": .95, seo: .95 };
let failed = false;
for (const mode of ["mobile", "desktop"]) {
  const report = JSON.parse(readFileSync("audit-reports/lighthouse-" + mode + ".json", "utf8"));
  for (const [key, minimum] of Object.entries(thresholds)) {
    const score = report.categories[key]?.score;
    console.log("LIGHTHOUSE " + mode + " " + key + ": " + Math.round(score * 100));
    if (typeof score !== "number" || score < minimum) failed = true;
  }
  for (const audit of Object.values(report.audits)) {
    if (audit.score !== null && audit.score < 1 && audit.scoreDisplayMode !== "informative") console.log("AUDIT " + mode + " " + audit.id + ": " + audit.title + " " + (audit.displayValue || ""));
  }
}
if (failed) process.exitCode = 1;
