// Meetingaholic — one word for the boss.
//
// The entry is a single word describing a boss: "Meetingaholic", the boss
// who answers every problem by scheduling another meeting. The program
// writes exactly that word, and nothing else, to /output/entry.txt.
//
// It runs on Node 22 with no dependencies and no network access. The word
// is checked before it is written: one word, no spaces, 1 to 30 characters,
// so the entry always passes the bounty gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Meetingaholic";
const MAX_CHARS = 30;
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

function main(): void {
  if (WORD.length < 1 || WORD.length > MAX_CHARS) {
    throw new Error(`entry word must be 1 to ${MAX_CHARS} characters`);
  }
  if (/\s/.test(WORD)) {
    throw new Error("entry word must be a single word with no spaces");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), WORD, "utf8");
}

main();
