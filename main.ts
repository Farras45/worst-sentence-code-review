// The Worst Sentence in a Code Review — make.fun bounty entry.
// Writes one line, the worst sentence someone could hear in a code review,
// to /output/entry.txt. Deterministic: same bytes on every run.

import { mkdirSync, readdirSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const ENTRY_FILE = join(OUTPUT_DIR, "entry.txt");

// The entry line. Exactly 132 characters, no trailing newline in the file.
const LINE =
  "You named the variable `data2_final_v2_REAL`, and I'm approving this because finding out what data2_final_v2 was would make it mine.";

function main(): void {
  // Create /output if it is missing.
  mkdirSync(OUTPUT_DIR, { recursive: true });

  // Clear only the contents of /output — never remove /output itself.
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }

  // Write the line as UTF-8 with no trailing newline.
  writeFileSync(ENTRY_FILE, LINE, "utf8");

  // Read it back from disk and verify byte-for-byte.
  const onDisk = readFileSync(ENTRY_FILE, "utf8");
  if (onDisk !== LINE) {
    throw new Error(
      `entry.txt mismatch: expected ${LINE.length} chars, got ${onDisk.length} chars`,
    );
  }
  // Guard the gate's format rules: 1-280 chars, no trailing newline, no
  // whitespace-only content, and ASCII-only bytes so byte length == char length.
  if (LINE.length < 1 || LINE.length > 280) {
    throw new Error(`entry length ${LINE.length} outside 1-280 chars`);
  }
  if (LINE.endsWith("\n") || LINE.trim().length === 0) {
    throw new Error("entry must not end with a newline or be only whitespace");
  }
  if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
    throw new Error("entry must be ASCII-only so bytes == chars");
  }
  console.log(`Wrote /output/entry.txt (${LINE.length} chars)`);
}

main();
