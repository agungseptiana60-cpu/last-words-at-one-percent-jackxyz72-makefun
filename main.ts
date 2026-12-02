// Entry program for the make.fun bounty "Last Words at One Percent"
// (u-jackxyz72-last-words-at-one-percent-e9892506).
//
// The whole entry is one line: the last words a phone battery says at
// 1% before the screen goes black. The grader runs this program and
// reads the single line it writes to entry.txt inside the output
// directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output
// mount:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft's accusation was wordy and spent its punch
// before the twist. The revision compresses the setup into a rapid
// inventory of painfully true dying-phone details — full brightness,
// forty tabs, no charger in sight — so the closing twist hits harder:
// the battery is not sad or noble, it is petty, and it spends its
// very last bar on this sentence instead of the owner's call. It never
// begs for a charger, never promises to be good, never says goodbye
// to the world — the three stock moves the brief warns against.
// 1. On subject, in the battery's own voice: "my last bar" is the
//    battery speaking about itself as it dies.
// 2. The laugh is the twist at the end: the final scrap of power goes
//    to a sentence, not to the thing the owner actually needs.
// 3. Specific and true: brightness, tabs, and the missing charger are
//    exactly how a real phone dies in its owner's hand.
export const ENTRY_LINE =
  "Full brightness, forty tabs, no charger in sight — I'm spending my last bar on this sentence, not your call.";

// Self-check against the gate before writing anything: the entry must
// be one line of 1 to 200 characters, not only white space. Failing
// loudly here beats shipping an entry the sealed scorer would list
// as invalid.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 200 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n')
) {
  throw new Error(
    `entry line must be a single line of 1 to 200 characters, got ${ENTRY_LINE.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE, 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
