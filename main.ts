import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
  The Soup Secret.
  A toddler has overheard something Mama said about Grandma's soup,
  and tonight that secret is worth exactly two bedtime stories.
  The threat is small, the stakes are enormous, and the whole deal
  lands on one final word: salt.
*/
const line =
  "Mama, two stories tonight, or I tell Grandma you said her soup needs salt.";

/* Guard: the entry must be one non-empty line of at most 120 characters. */
if (!line || line.includes("\n") || [...line].length > 120) {
  throw new Error("line must be non-empty, single-line, and at most 120 characters");
}

/* Write the line to entry.txt inside the grader-provided output folder,
   creating that folder first if it does not exist yet. */
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
