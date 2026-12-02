// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
//
// One plain-text sentence, a single line, giving an unpopular food opinion
// that could spark an argument at any dinner table. The program writes the
// line to /output/entry.txt (no trailing newline: a smaller text wins an
// exact tie on win rate, and the gate counts 1-180 characters).
//
// The chosen line, after weighing three candidates against the judge's
// brief (wit first, then originality, relatability, brevity):
//   "Anyone who salts their food before tasting it is confessing they never
//    trusted the cook, themselves included."
// It wins because it accuses someone AT the table — the cook's honour is
// the stake, so the argument starts the second it is said out loud — and
// the sting lands twice: first on the salter, then on the cook, even when
// the cook is the salter themselves.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Anyone who salts their food before tasting it is confessing they never trusted the cook, themselves included.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  if (LINE.length < 1 || LINE.length > 180) {
    throw new Error(`entry is ${LINE.length} characters, must be 1-180`);
  }
  if (LINE.trim() !== LINE || LINE.includes("\n")) {
    throw new Error("entry must be a single line with no surrounding whitespace");
  }
  // One sentence only: exactly one terminal full stop, no other
  // sentence-ending punctuation hiding a second sentence inside.
  const terminators = (LINE.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !LINE.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  // In the grading sandbox /output already exists as a mount; only create
  // it when it is missing (local runs), never chmod/remove it.
  if (!existsSync(OUT_DIR)) {
    mkdirSync(OUT_DIR, { recursive: true });
  }
  writeFileSync(OUT_FILE, LINE, "utf8");
}

main();
