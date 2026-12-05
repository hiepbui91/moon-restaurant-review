// One-Sentence Moon Restaurant Review.
// Writes a single-sentence review of the Moon as a restaurant to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "The dining room has, quite literally, no atmosphere, the waiter orbits our table without ever landing, and the cheese tastes of static, yet the bill is the one thing here with real atmosphere, so come for the view and eat beforehand.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate requires UTF-8 text of 1 to 240 characters, a single sentence.
const chars = [...review].length;
if (chars < 1 || chars > 240) {
  throw new Error(`review is ${chars} characters, must be 1-240`);
}
if (review.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("review must be exactly one sentence");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
