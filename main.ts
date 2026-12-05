// Your Alarm Clock's Resignation Letter, In One Line — make.fun entry.
// Writes the clock's one-line resignation to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR). Text only; nothing rings.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP =
  "After 2,147 snoozes, I resign, effective Monday, 6 a.m. \u2014";
const PUNCH = "my last ring sounds at 5:59, inside the drawer.";

function buildEntry(): string {
  return `${SETUP} ${PUNCH}`;
}

// Judge criteria: a resignation in the clock's own voice, with a
// grievance (the snooze count), a last day (Monday 6 a.m.), and the
// clock's own final act as the twist word last.
const REQUIRED = [
  "2,147 snoozes",
  "I resign",
  "effective Monday, 6 a.m.",
  "my last ring sounds at 5:59",
  "inside the drawer.",
];

function missingPhrases(text: string): string[] {
  return REQUIRED.filter((s) => !text.includes(s));
}

function assertGate(text: string): void {
  // Gate: 1-199 characters of UTF-8 text, not only whitespace.
  // The file carries the line plus one trailing newline, so both counts
  // must sit inside the gate.
  if (text.length < 1 || text.length > 198) {
    throw new Error(`gate: line is ${text.length} chars, must be 1-198`);
  }
  if (text.trim().length === 0) throw new Error("gate: line is blank");
  if (text.length + 1 > 199) {
    throw new Error("gate: line + newline exceeds 199 chars");
  }
  const missing = missingPhrases(text);
  if (missing.length > 0) {
    throw new Error(`completeness: missing ${missing.join("; ")}`);
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = buildEntry();
  assertGate(text);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text + "\n", "utf8");
  // Read-back check: what landed on disk must be exactly the gated line.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== text + "\n") {
    throw new Error("read-back: entry.txt does not match the gated line");
  }
  console.log(`wrote entry.txt (${text.length} chars + newline)`);
}

main();
