import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Most Honest Warning Label for Humans — one line, one sentence,
// flat safety-label voice. One concrete instruction ("Do not shake"),
// two specific numbers (19 hours, 94%), twist in the last word.
const LABEL =
  "WARNING: Do not shake this human: awake for 19 hours, it is now 94% confident about things it has never even read.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL, "utf8");
