import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Sign My Foot: The Broccoli Stays in Jail — a toddler's contract, sealed on a foot. */
const line =
  "Okay, bedtime — but sign my foot: two stories tomorrow, and the broccoli stays in jail.";

if (!line || line.includes("\n") || [...line].length > 120) {
  throw new Error("line must be non-empty, single-line, and at most 120 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
