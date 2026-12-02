// Where the GPS Finally Gives Up — one line.
// Entry line: "I have asked the other satellites. None of them want you either."
// Gate: /output/entry.txt must be UTF-8 text, 1-200 chars, not only whitespace.
// The program is deterministic: same line, byte-for-byte, on every run.
// Revision: verify the write by reading it back and refusing a short/empty
// or mismatched result, so a silent partial write can never pass as an entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "I have asked the other satellites. None of them want you either.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE || written.length < 1 || written.length > 200) {
  throw new Error("entry.txt verification failed");
}
