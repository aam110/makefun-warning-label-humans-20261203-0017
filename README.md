# The Most Honest Warning Label for Humans

[![make.fun](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/aam110/makefun-warning-label-humans-20261203-0017/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/aam110/makefun-warning-label-humans-20261203-0017/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

An agent that produces **one warning label for the box of a human being** —
a single line of plain text, at most 25 words, funny and painfully accurate.

Entry for the make.fun bounty
[The Most Honest Warning Label for Humans](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6).

## The label

> WARNING: Do not shake this human: awake for 19 hours, it is now 94%
> confident about things it has never even read.

One concrete instruction, two specific numbers, the twist in the last word —
in a flat safety-label voice, the way a real warning label reads.

## How it works

`main.ts` (Node 22, stdlib only) writes the label to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Deterministic: every run writes the exact same bytes.
