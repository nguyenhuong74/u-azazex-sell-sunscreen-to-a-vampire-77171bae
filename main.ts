// Sell Sunscreen to a Vampire — one line, written to /output/entry.txt.
// The pitch skips the coffin/mirror/garlic jokes: after 400 years, the
// thing this vampire has actually missed is brunch, and one coat of
// sunscreen turns noon mimosas from a suicide note into a reservation.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Vampire, 400 years immortal and you've never once done brunch — one coat of this sunscreen and noon mimosas stop being a suicide note.";

// Gate: UTF-8 text of 1 to 199 characters, not only whitespace, one line.
// The trailing newline counts, so the line itself may hold at most 198.
const trimmed = line.trim();
if (trimmed.length === 0) throw new Error("entry must not be only whitespace");
if (/[\r\n]/.test(line)) throw new Error("entry must be a single line");
if (line !== trimmed) throw new Error("entry must not have surrounding whitespace");
const charCount = [...line].length;
if (charCount + 1 > 199) {
  throw new Error(`entry is ${charCount} characters; with the newline it exceeds 199`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
