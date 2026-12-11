import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const text = "Eggs, miso, butter: whisk 2 eggs with 1 tsp miso, scramble in foaming butter on low heat, rest 30 seconds off the flame — tastes like a chef's omelette.";

// Reject line breaks, including Unicode next-line and paragraph separators.
if (/[\r\n\u0085\u2028\u2029]/u.test(text)) {
  throw new Error("Entry must not contain a line break.");
}
// Count Unicode code points rather than UTF-16 code units.
const characterCount = Array.from(text).length;
if (characterCount < 1 || characterCount > 160) {
  throw new Error("Entry must contain 1–160 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), text, "utf8");
