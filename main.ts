// Entry for "Cat Hotel Review: One Line, No Mercy" (make.fun).
// Writes the review — exactly one line — to entry.txt in OUTPUT_DIR.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Four stars: the bed is a warm lap, the chef opens tins on request, concierge opens doors — one star lost because housekeeping keeps relocating my sunbeam.";

function resolveOutputDir(): string {
  const dir = process.env.OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(dir, { recursive: true });
    return dir;
  } catch {
    mkdirSync("./output", { recursive: true });
    return "./output";
  }
}

function main(): void {
  // Validation first: 1-159 chars, not only whitespace, no leading/trailing
  // whitespace, single line.
  if (LINE.length < 1 || LINE.length > 159) {
    throw new Error(`line must be 1-159 chars, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("line must not have leading/trailing whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // No control characters other than the line breaks already rejected above.
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(LINE)) {
    throw new Error("line must not contain control characters");
  }
  // Freshness guard: refuse the usual cat-joke material the judge brief
  // names as stale (knocked glass, 3am feeding, cardboard box), so the
  // line can never drift back into it.
  const STALE = ["glass", "3am", "3 am", "cardboard"];
  for (const word of STALE) {
    if (LINE.toLowerCase().includes(word)) {
      throw new Error(`line uses stale cat-joke material: ${word}`);
    }
  }
  // UTF-8 round-trip: the stored bytes must decode back to exactly this line.
  if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
    throw new Error("line is not valid UTF-8 text");
  }

  const dir = resolveOutputDir();
  const path = join(dir, "entry.txt");
  writeFileSync(path, LINE, "utf8"); // no trailing newline

  const back = readFileSync(path, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  console.log(`Wrote ${LINE.length} characters to ${path}`);
}

main();
