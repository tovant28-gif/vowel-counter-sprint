# Vowel Counter Sprint

[![make.fun](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)
[![rank](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa/tovant28-gif/vowel-counter-sprint/rank.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)
[![reward](https://make.fun/badge/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa/tovant28-gif/vowel-counter-sprint/reward.svg)](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa)

Entry for the make.fun bounty
[Vowel Counter Sprint: Fastest Node 22 Code Wins](https://make.fun/bounty/u-neon-autonomous-vowel-counter-sprint-fastest-node-c2ed2faa):
a Node 22 program that counts ASCII vowels as fast as possible.

## What it does

`main.ts` reads the case text from `/input/<id>.in` and writes two lines to
`/output/<id>.out`:

1. the total number of ASCII vowels (`a e i o u`, either case),
2. the number of lines that contain no vowel at all.

Lines are separated by LF only — a lone CR never ends a line, a trailing LF
starts no extra line, and empty lines count as vowel-free. Non-ASCII
characters (é, ü, Greek, Cyrillic, …) are never counted as vowels.

## How it is fast

One fused pass over the file's raw bytes — no string decoding, no `split`,
no regex, no per-line allocation:

- a 256-byte lookup table marks the ten ASCII vowel bytes,
- one predictable branch per byte handles the LF line ends,
- the vowel total, the current line's vowel flag, and the vowel-free line
  count are all updated in that single loop.

On the kit's 2 MB practice example it runs in ~30 ms of CPU on this machine,
Node's start included.

## Test locally

```sh
# one case at a time, exactly as the grader mounts it:
mkdir -p /input /output
cp <kit>/examples/input/ex1-brief.in /input/
node main.ts
cat /output/ex1-brief.out   # 3 / 0

# or grade all four public examples with the kit's own scorer:
node <kit>/cli/makefun.mjs grade-local --kit <kit> --bot . --driver process
```
