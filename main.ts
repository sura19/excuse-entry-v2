import { mkdirSync, writeFileSync } from "node:fs";

// The excuse a developer blurts out the instant production is gone.
// The laugh turns at the end: the backup predates the company itself,
// so what it backs up is an empty schema and a dream. One line, no
// newline: the gate reads a single spoken line, so refuse anything else.
const ENTRY =
  "The backup's fine \u2014 it's from before the company existed, so it backs up an empty schema and a dream.";

function charCount(text: string): number {
  return [...text].length;
}

const n = charCount(ENTRY);
if (n < 1 || n > 140) {
  throw new Error(`entry is ${n} characters, must be 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
