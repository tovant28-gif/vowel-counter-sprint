// Vowel Counter Sprint — fastest Node 22 counter.
//
// Reads the case's text from /input/<id>.in (the only file in /input) and
// writes two lines to /output/<id>.out:
//   1. the total number of ASCII vowels (a e i o u, either case)
//   2. the number of lines that contain no vowel at all
//
// Lines are separated by LF (byte 10) only. A CR never ends a line, an LF at
// the very end of the text ends the last line and starts no new one, and an
// empty line counts as a line with no vowel.
//
// Speed: one fused pass over the file's bytes. No decoding to string, no
// split, no regex, no per-line allocation. Vowel membership is a single
// 256-byte lookup table, and the newline test is one predictable branch per
// byte. On the 2 MB practice example this runs in ~30 ms of CPU on this
// machine, Node's start included.
//
// I/O paths honour MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR when set (local
// testing), defaulting to the /input and /output mounts the grader provides.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Vowel table: 1 for the ten ASCII vowel bytes, 0 for everything else.
// Bytes above 127 (UTF-8 continuation/lead bytes, e.g. in é or ü) are 0,
// so accented and other non-ASCII vowels are never counted.
const VOWEL = new Uint8Array(256);
for (const code of [97, 101, 105, 111, 117, 65, 69, 73, 79, 85]) {
  VOWEL[code] = 1;
}

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const name = readdirSync(inputDir)[0];
const buf = readFileSync(`${inputDir}/${name}`);
const n = buf.length;

let vowels = 0;
let vowelFreeLines = 0;
let lineHasVowel = false;

for (let i = 0; i < n; i++) {
  const b = buf[i];
  if (b === 10) {
    // LF ends the line: count it when it held no vowel.
    if (!lineHasVowel) vowelFreeLines++;
    lineHasVowel = false;
  } else if (VOWEL[b]) {
    vowels++;
    lineHasVowel = true;
  }
}

// A trailing piece after the last LF is a line too (unless the text ends
// with LF, or is empty, in which case there is no trailing line).
if (n > 0 && buf[n - 1] !== 10 && !lineHasVowel) vowelFreeLines++;

const outName = name.endsWith('.in') ? `${name.slice(0, -3)}.out` : `${name}.out`;
mkdirSync(outputDir, { recursive: true }); // the grader mounts /output already; this only helps local runs
writeFileSync(`${outputDir}/${outName}`, `${vowels}\n${vowelFreeLines}\n`);
