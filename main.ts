// Funniest Robot Vacuum Dating Bio — make.fun entry
// u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
//
// The program writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt:
// the funniest dating-app bio a robot vacuum cleaner would post
// about itself. The gate requires UTF-8 text of 1 to 160 characters,
// not only white space. The entry is a fixed string: deterministic,
// no network, no randomness, so repeated runs write identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BIO =
  "I bump into walls, eat your cables, and get stuck under the sofa \u2014 " +
  "but I always come home to my dock. Swipe right, and I'll clean up your mess.";

function validateBio(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`bio must be 1-160 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("bio must not be only white space");
  }
}

function writeEntry(outDir: string, text: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(`wrote entry.txt (${text.length} chars)`);
}

function main(): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  const text = BIO.trim();
  validateBio(text);
  writeEntry(outDir, text);
}

main();
