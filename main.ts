// make.fun bounty entry: Your Houseplant's One-Line Review of You
// https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
// Writes the single-line entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22.18+ stdlib only — no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Three stars: waters me like a rumor, moves me for 'better light' weekly, and still expects a jungle — I am a pothos, not a miracle.";

export const ENTRY_CAP = 199;

export function validateEntry(entry: string): void {
  if (entry.length < 1 || entry.length > ENTRY_CAP) {
    throw new Error(
      `entry must be 1–${ENTRY_CAP} characters, got ${entry.length}`,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be empty or whitespace-only");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line (no newline characters)");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (!/[A-Za-z]/.test(entry)) {
    throw new Error("entry must contain at least one letter");
  }
  // Reject any other control characters (tab, bell, etc.) — a clean
  // single line must contain only printable characters and spaces.
  if (/[\u0000-\u001F\u007F]/.test(entry)) {
    throw new Error("entry must not contain control characters");
  }
  // A review is more than one word: require at least one space so the
  // entry cannot degenerate into a bare label like "Pothos."
  if (!entry.includes(" ")) {
    throw new Error("entry must contain more than one word");
  }
}

export function writeEntry(entry: string): string {
  validateEntry(entry);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== entry) {
    throw new Error("round-trip check failed: entry.txt differs from entry");
  }
  // Byte-length verification: the file must hold exactly the entry's
  // UTF-8 bytes (the em dash is multi-byte) with no trailing newline.
  const expectedBytes = Buffer.byteLength(entry, "utf8");
  const actualBytes = readFileSync(outPath).length;
  if (actualBytes !== expectedBytes) {
    throw new Error(
      `byte-length mismatch: expected ${expectedBytes}, got ${actualBytes}`,
    );
  }
  return outPath;
}

const outPath = writeEntry(ENTRY);
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
