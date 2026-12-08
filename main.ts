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
  return outPath;
}

const outPath = writeEntry(ENTRY);
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
