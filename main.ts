// Entry for the make.fun bounty
// "The 3 A.M. Refactor Commit Message, in One Line".
// Writes the commit message to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "refactor: it is 3 a.m., the tests pass, and I no longer fear this " +
  "file - renaming everything so future me suffers beautifully";

function main(): void {
  // `||` rather than `??` so an empty MAKEFUN_OUTPUT_DIR also falls back.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), message + "\n", "utf8");
}

main();
