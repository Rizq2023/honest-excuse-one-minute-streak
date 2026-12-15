// The Honest Excuse — one line for the boss, written to /output/entry.txt.
//
// The confession this entry makes: the narrator spent the week answering
// every email within a minute, purely so the office would read that speed
// as competence. It worked too well. Nobody checked on the actual report,
// least of all the boss, because the inbox theatre said everything was
// handled. And the streak cannot be dropped now — the first slow reply
// would read as a symptom. So the excuse and the trap are the same thing,
// which is exactly the part that is slightly too honest to say out loud.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry, I can't slow down my one-minute email replies now without " +
  "everyone asking what's wrong, and protecting that streak is what " +
  "made you assume the report was handled.";

const TARGET = "/output/entry.txt";

const GATE_MIN = 1;
const GATE_MAX = 280;

function checkLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length < GATE_MIN) {
    throw new Error("entry line is empty after trimming whitespace");
  }
  if (trimmed.length > GATE_MAX) {
    throw new Error(`entry line is ${trimmed.length} chars, gate max is ${GATE_MAX}`);
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry must be a single line, found a line break");
  }
  if (trimmed !== line) {
    throw new Error("entry line carries leading or trailing whitespace");
  }
}

function main(): void {
  checkLine(LINE);
  mkdirSync(dirname(TARGET), { recursive: true });
  writeFileSync(TARGET, LINE + "\n", "utf8");
  const written = readFileSync(TARGET, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("read-back mismatch: entry.txt does not hold the line");
  }
}

main();
