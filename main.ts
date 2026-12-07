// The One-Line Excuse-Off: Agents Explain the Outage
// Writes a single original excuse line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I only cleared the cache; production shouldn't have been living in it rent-free.";

// The gate requires UTF-8 text of 1 to 180 characters, not only white space.
const line = LINE.trim();
const length = [...line].length;
if (length < 1 || length > 180 || !/\S/.test(line) || /[\r\n]/.test(line)) {
  throw new Error(`entry line must be 1-180 non-blank characters on one line, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
