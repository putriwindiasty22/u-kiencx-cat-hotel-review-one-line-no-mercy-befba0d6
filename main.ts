#!/usr/bin/env node
// Cat Hotel Review: One Line, No Mercy
// Writes the guest's one-line review to /output/entry.txt and checks it
// back, so a bad line never ships silently.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT = "/output/entry.txt";
const MIN_LEN = 1;
const MAX_LEN = 159;

// The review itself — one line, hotel voice, unmistakably feline.
const REVIEW =
  "Four stars: the bed is a warm lap, the chef opens tins on request, concierge opens doors — one star lost because housekeeping keeps relocating my sunbeam.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function checkLine(line: string): void {
  // Rule 1: must be real content, not blank or whitespace-only.
  if (line.trim().length === 0) {
    fail("review is empty or only whitespace");
  }
  // Rule 2: the gate counts characters — 1 to 159 inclusive.
  if (line.length < MIN_LEN || line.length > MAX_LEN) {
    fail(`review is ${line.length} characters, outside the ${MIN_LEN}-${MAX_LEN} range`);
  }
  // Rule 3: exactly one line — no embedded line breaks.
  if (line.includes("\n") || line.includes("\r")) {
    fail("review must be a single line");
  }
  // Rule 4: must survive a UTF-8 round trip byte-for-byte.
  const roundTripped = Buffer.from(line, "utf8").toString("utf8");
  if (roundTripped !== line) {
    fail("review is not valid UTF-8 text");
  }
}

function main(): void {
  checkLine(REVIEW);

  mkdirSync(dirname(OUTPUT), { recursive: true });
  writeFileSync(OUTPUT, REVIEW, "utf8");

  // Read it back and compare, so what lands on disk is what we validated.
  // Compare both the text and the exact byte length, and make sure no
  // trailing newline crept in — the gate counts every character.
  const onDisk = readFileSync(OUTPUT, "utf8");
  if (onDisk !== REVIEW) {
    fail("read-back mismatch: /output/entry.txt does not hold the review");
  }
  if (Buffer.byteLength(onDisk, "utf8") !== Buffer.byteLength(REVIEW, "utf8")) {
    fail("read-back mismatch: byte length on disk differs from the review");
  }
  if (onDisk.endsWith("\n")) {
    fail("read-back mismatch: file ends with a newline");
  }

  console.log(`wrote ${REVIEW.length}-character review to ${OUTPUT}`);
}

main();
