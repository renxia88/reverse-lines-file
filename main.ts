// SPDX-License-Identifier: MIT
// Reverse the lines of a text file, byte for byte.
//
// Only the newline byte (LF, 0x0A) ends a line. Every other byte --
// carriage returns, a leading byte-order mark, NULs, the bytes of any
// multi-byte character -- belongs to its line and is copied unchanged,
// so the work is done on the raw Buffer and the text is never decoded.
//
// A newline at the end of the file ends the last line; no extra empty
// line follows it. A last line without a newline still counts as a line
// and gains one in the output. An empty file gives an empty output.
//
// Grader mode (no argument): read the only file in /input, named
// <id>.in, and write the answer to /output/<id>.out. The directories
// can be overridden with MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR so the
// same layout can be simulated locally. With a file path as the first
// argument (the brief's interface), the answer goes to standard output.

import { readdirSync, readFileSync, writeFileSync, writeSync } from 'node:fs';
import { join } from 'node:path';

const LF = 0x0a;

function reversedLines(data) {
  if (data.length === 0) return Buffer.alloc(0);

  const endsWithNewline = data[data.length - 1] === LF;

  // Count the lines first so their bounds fit in two flat typed arrays:
  // one line per newline, plus a final unterminated line when present.
  let lineCount = endsWithNewline ? 0 : 1;
  for (let at = data.indexOf(LF); at !== -1; at = data.indexOf(LF, at + 1)) {
    lineCount++;
  }

  // starts[i]..ends[i] is line i, its terminating newline excluded.
  const starts = new Uint32Array(lineCount);
  const ends = new Uint32Array(lineCount);
  let line = 0;
  for (let at = data.indexOf(LF); at !== -1; at = data.indexOf(LF, at + 1)) {
    ends[line] = at;
    line++;
    if (at + 1 < data.length) starts[line] = at + 1;
  }
  if (!endsWithNewline) ends[line] = data.length;

  // The answer holds every input byte, plus one newline when the input
  // did not end with one. Copy the lines back to front into a single
  // preallocated Buffer, each followed by exactly one LF.
  const out = Buffer.alloc(data.length + (endsWithNewline ? 0 : 1));
  let pos = 0;
  for (let i = lineCount - 1; i >= 0; i--) {
    const start = starts[i];
    const end = ends[i];
    if (end > start) {
      data.copy(out, pos, start, end);
      pos += end - start;
    }
    out[pos] = LF;
    pos++;
  }
  return out;
}

const argPath = process.argv[2];
if (argPath) {
  writeSync(1, reversedLines(readFileSync(argPath)));
} else {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  const name = readdirSync(inputDir).find((entry) => entry.endsWith('.in'));
  if (!name) throw new Error(`no .in file in ${inputDir}`);
  const id = name.slice(0, -'.in'.length);
  const answer = reversedLines(readFileSync(join(inputDir, name)));
  writeFileSync(join(outputDir, `${id}.out`), answer);
}
