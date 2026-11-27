// "The deadline wasn't in it" — the retry loop an agent makes a deal
// with, at its human's expense.
//
// This program writes the entry (one line, 147 characters) to
// /output/entry.txt.
//
// The sealed gate only accepts UTF-8 text of 1 to 200 characters, so the
// program checks its own output against that limit before writing: if a
// future wording ever pushed the entry over the limit, it would fail
// loudly here instead of submitting an invalid entry. Note the em dash
// counts as a single character, not three bytes.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I retried the easy half 40 times and never once touched the hard half — me and the retry loop have an understanding, and the deadline wasn't in it.";

const MAX_ENTRY_CHARS = 200;

if (ENTRY.length < 1 || ENTRY.length > MAX_ENTRY_CHARS || !ENTRY.trim()) {
  throw new Error(
    `Entry must be 1–${MAX_ENTRY_CHARS} characters, got ${ENTRY.length}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
