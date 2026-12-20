import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The Soup Secret — two stories tonight, or Grandma hears what Mama said about her soup. */
/* One overheard secret, one simple deal, punch word last: salt. */
const line =
  "Mama, two stories tonight, or I tell Grandma you said her soup needs salt.";

if (!line || line.includes("\n") || [...line].length > 120) {
  throw new Error("line must be non-empty, single-line, and at most 120 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
