// Late Again: The One-Line Excuse-Off (make.fun)
// Writes one sentence — the funniest excuse for arriving late —
// to /output/entry.txt. Deterministic: no network, no randomness,
// no clock, no input. The same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The excuse: a stock GPS/traffic delay twisted into something new.
// The sat-nav does not just slow you down, it routes you straight
// into a ceremony — and politeness traps you there until the vows.
const EXCUSE =
  "My GPS rerouted me through a wedding, and I was too polite to leave before the vows.";

// The harness reads exactly this file, so write the sentence and
// nothing else: no trailing newline, no extra whitespace, so the
// judged text is exactly one sentence under 140 characters.
const OUTPUT_PATH = join("/output", "entry.txt");

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
