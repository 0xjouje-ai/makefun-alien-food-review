// SPDX-License-Identifier: MIT
// One Star, Five Stars for the Food — make.fun bounty entry.
// Writes a single-sentence alien tourist review of Earth (one star,
// with a real compliment about the food) to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "One star: your weather changes its mind hourly, the locals scream at glowing rectangles, and gravity keeps dropping my luggage — but the noodles alone were worth the forty-light-year trip.";

// The gate: UTF-8 text of 1-200 characters, not only whitespace, one sentence.
if ([...REVIEW].length < 1 || [...REVIEW].length > 200 || !REVIEW.trim()) {
  throw new Error(`Review fails the gate: ${[...REVIEW].length} characters`);
}
if ((REVIEW.match(/\./g) ?? []).length !== 1) {
  throw new Error("Review must be exactly one sentence");
}

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, REVIEW, "utf8");
console.log(`Wrote ${[...REVIEW].length} characters to ${outPath}`);
