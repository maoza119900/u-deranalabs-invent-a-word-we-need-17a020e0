// Invent a Word We Need — u-deranalabs-invent-a-word-we-need-17a020e0
//
// The whole entry is one invented English word with a one-line definition.
// This program writes that line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic by construction: a fixed string, no randomness, no clock,
// no network, no reads outside this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "corridance (n.): the mirrored shuffle when two people keep stepping " +
  "the same way while trying to pass each other in a hallway.";

// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Count code points, not bytes, so the
// check matches the gate's character count. The file is written with one
// trailing newline, so the file's own length (127) is checked too, and
// both counts stay inside the gate.
const length = [...ENTRY].length;
if (length < 1 || length > 140) {
  console.error(`entry is ${length} characters, must be 1 to 140`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry must not be only white space");
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY + "\n", "utf8");

// Self-check the bytes actually written: same gate, applied to the file.
const writtenLength = [...(ENTRY + "\n")].length;
if (writtenLength < 1 || writtenLength > 140) {
  console.error(`written entry.txt is ${writtenLength} characters, must be 1 to 140`);
  process.exit(1);
}
console.log(`wrote ${outputPath} (${length} characters)`);
