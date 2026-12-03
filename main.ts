import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Four hundred worlds in, and Earth still makes visitors queue for two hours to be told their tentacles count as liquids. One star; the customs officer was polite, the planet was not.";

// One-star verdict from a weary alien tourist: a single specific grievance
// (the customs queue), delivered deadpan, closed with a review-site verdict.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`Wrote ${review.length} characters to /output/entry.txt`);
