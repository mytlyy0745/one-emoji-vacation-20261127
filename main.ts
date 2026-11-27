// One Emoji, One Dream Vacation — make.fun entry program.
//
// Reads the single-emoji entry shipped beside this file (entry.txt),
// checks it really is exactly one emoji and nothing else, then writes
// those exact bytes to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and reads the file back to prove the bytes survived untouched.
//
// Node 22+, standard library only, fully deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Where the entry lives: next to this script, wherever it is run from.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");

// The grader hands us the output folder; fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(resolve(outputDir), "entry.txt");

// A grapheme segmenter is the honest way to count "one emoji": some
// emojis are several code points (base + variation selector, ZWJ joins)
// yet read as a single character on screen.
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });

// Roughly: does this grapheme look like an emoji? The Extended_Pictographic
// property covers pictographic symbols, which is what an emoji is made of.
const EMOJI_LIKE = /\p{Extended_Pictographic}/u;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main() {
  let raw;
  try {
    raw = readFileSync(sourcePath);
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  // The entry must be valid UTF-8. Re-encoding the decoded text must
  // reproduce the source bytes exactly; any difference means the bytes
  // were not clean UTF-8 (or contained a stray replacement character),
  // so refuse rather than guess.
  const text = raw.toString("utf8");
  if (!Buffer.from(text, "utf8").equals(raw)) {
    fail("entry.txt is not valid UTF-8");
  }

  // The kit gate allows 1 to 8 characters. Count in code points here,
  // which is the strictest reading: our single emoji is 2 code points
  // (base + variation selector) and comfortably inside the gate.
  const codePointCount = [...text].length;
  if (codePointCount < 1 || codePointCount > 8) {
    fail(`entry is ${codePointCount} character(s); the gate allows 1 to 8`);
  }

  // Exactly one grapheme, and that grapheme must be an emoji. Anything
  // else — empty, two emojis, words, a stray newline — fails the gate.
  const graphemes = [...segmenter.segment(text)].map((part) => part.segment);
  if (graphemes.length !== 1) {
    fail(`entry must be exactly one emoji, found ${graphemes.length} grapheme(s)`);
  }
  if (!EMOJI_LIKE.test(graphemes[0])) {
    fail("the single grapheme is not an emoji");
  }
  if (text.trim() !== text) {
    fail("entry has leading or trailing whitespace");
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, raw);

  // Read back and compare byte for byte: the grader gates on the exact
  // bytes, so a silent re-encoding would be a silent failure.
  const written = readFileSync(outputPath);
  if (!written.equals(raw)) {
    fail("verification failed: output bytes differ from entry.txt");
  }

  console.log(
    `wrote ${written.length} byte(s), ${codePointCount} code point(s), ` +
      `1 grapheme to ${outputPath}: ${text}`,
  );
}

main();
