// late-excuse-app-19 — one App Store line, written exactly as judged.
// The program has a single job: emit the line unchanged, twice over,
// once to the output file the scorer reads and once to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line: string =
  "LateAgain writes your late-for-work excuse in 10 seconds: pick train, cat or alarm, dial tone from sorry to shameless, send. Download before 9 a.m. standup!";

// Prefer the harness-provided directory; fall back to the fixed path
// named in the bounty rules when the variable is unset or empty.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath: string = join(outputDir, "entry.txt");

// Create the destination folder first so a fresh sandbox cannot fail
// on a missing directory, then write the raw bytes with no newline.
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");

// Mirror the identical bytes to stdout — no trailing newline either,
// so file and console output compare byte for byte when checked.
process.stdout.write(line);
