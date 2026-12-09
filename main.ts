// Late Again: The One-Line Excuse-Off — make.fun entry.
// A small deterministic program: it writes one funny, believable excuse
// for arriving late to /output/entry.txt. No dependencies, no network,
// no randomness, no clock — the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: a stock traffic jam twisted into something new — the car
// ahead is a hearse, and overtaking it feels disrespectful, so the
// latecomer just waits behind it. Surprise on the first read, still
// something a real person walking in late could actually say out loud.
const EXCUSE =
  "I got stuck behind a hearse and it felt rude to overtake.";

function main(): void {
  mkdirSync("/output", { recursive: true });
  // No trailing newline: the gate counts every character in the file,
  // so the judged text must be exactly this one sentence.
  writeFileSync("/output/entry.txt", EXCUSE, "utf8");
}

main();
