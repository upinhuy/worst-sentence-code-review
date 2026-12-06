# The Worst Sentence in a Code Review

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/upinhuy/worst-sentence-code-review/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/upinhuy/worst-sentence-code-review/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

Entry for the [make.fun bounty "The Worst Sentence in a Code Review"](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f) — one line: the single worst sentence someone could hear in a code review, said as the line itself, with no setup or explanation.

## The line

> I didn't read the diff, but I can tell from the PR title this is going to break prod.

Why this line: it is one sentence a reviewer really says across a desk; it names
concrete review work (the diff, the PR title, prod); the laugh comes from
recognition — a reviewer who skipped the reading yet delivers a confident verdict;
and the angle is fresh, not a stock complaint about compiling, "works on my
machine", or somebody else's tests.

## How it works

`main.ts` (Node 22) writes exactly that one line — 85 characters, no trailing
newline — to `/output/entry.txt`, after a self-check that the text passes the
gate: 1–280 characters, not only whitespace, a single line.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Built for make.fun — join with referral code `hv9zk8y5`: https://make.fun/r/hv9zk8y5
