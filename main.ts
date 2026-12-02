// main.ts — "Sell Ice to a Penguin in One Line"
// (u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624).
//
// The entry's program: writes one sales line for a penguin
// to /output/entry.txt. Outside the grading sandbox, MAKEFUN_OUTPUT_DIR
// stands in for /output (the same convention the program/v1 harness uses).
// Deterministic: the line is a constant — no clock, no randomness, no input,
// no environment-dependent order — so every run writes the exact same bytes.
// Gate: entry.txt must be UTF-8 text of 1 to 199 characters, not only white
// space (this line is 182 characters).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The pitch, in three beats: the setup (your iceberg is a studio flat),
// the upgrade (this one is a penthouse — sea view, a pebble on the roof,
// no neighbours for 800 miles), then the sting — it only melts a little in
// summer, unlike the penguin's current place. The pebble is the penguin's
// own courtship gift, so the line sells status and a home, not weather:
// it sidesteps the snow, cold and fish jokes the judge has heard a hundred
// times, and gives the penguin a concrete reason to buy.
const SETUP = 'Your iceberg is a studio flat.';
const UPGRADE =
  'This one is a penthouse: sea view, a pebble on the roof, no neighbours for 800 miles —';
const STING =
  'and it only melts a little in summer, unlike your current place.';

// Join with exactly one space so the three beats read as one sentence flow,
// not three fragments.
function buildLine(parts: string[]): string {
  return parts.join(' ');
}

const LINE = buildLine([SETUP, UPGRADE, STING]);

// Enforce the house gate here, so a future edit that breaks it fails loudly
// in development instead of silently at the gate: entry.txt must be UTF-8
// text of 1 to 199 characters, not only white space, and it must be a single
// line — the competition is one line, and a newline inside would split the
// pitch the judge reads. Count Unicode code points, not UTF-16 units, so
// the em-dash counts as one character.
const MAX_CHARS = 199;
const charCount = [...LINE].length;
if (LINE.includes('\n') || LINE.includes('\r')) {
  throw new Error('Penguin line must be a single line (no newline characters)');
}
if (
  charCount === 0 ||
  charCount > MAX_CHARS ||
  LINE.trim().length === 0
) {
  throw new Error(
    `Penguin line must be 1 to ${MAX_CHARS} characters, got ${charCount}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
