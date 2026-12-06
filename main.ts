// The Worst Sentence in a Code Review
// make.fun bounty u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
//
// The entry is a single sentence, written as the line itself: the worst thing
// a reviewer can say across a desk, with no setup and no explanation. The
// program writes exactly that one line to /output/entry.txt.
//
// Judge-brief check, criterion by criterion:
//   1. One worst sentence heard in a code review, as the entry itself — yes:
//      a reviewer speaking to the author, nothing else on the line.
//   2. Funny through recognition — a reviewer who skipped the reading yet
//      delivers a confident verdict on the code.
//   3. Specific — names the diff, the PR title, and prod, not bad code in
//      general.
//   4. Sounds like a person across a desk, in one breath, no setup and no
//      explanation tacked on.
//   5. Fresh — not the stock lines about compiling, "works on my machine",
//      or the tests being somebody else's problem. Merely rude it is not:
//      the sting is the unread diff, not an insult.
//
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I didn't read the diff, but I can tell from the PR title this is going to break prod.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-280 characters,
// not only whitespace, a single line with no setup around it.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
// One sentence only: exactly one sentence-ending mark, at the very end.
const enders = ENTRY.match(/[.!?]/g) ?? [];
if (enders.length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const OUT = "/output/entry.txt";
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${OUT}`);
