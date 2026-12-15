// Entry for make.fun's "One Line: The Funniest Reason You Are Running
// Late Today". No traffic, no alarm clock: a goose, a driveway, and a
// hostage negotiation settled in sandwiches. The whole scene has to land
// in one read, so the line spends its words on the standoff and the price.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — a goose took my driveway hostage and refused all terms except the bread I'd packed for lunch.";

// Sealed gate: /output/entry.txt, UTF-8, 1 to 200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function checkExcuse(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`excuse is ${chars} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) throw new Error("excuse must be one line");
  if (line !== line.trim()) throw new Error("no leading/trailing whitespace");
  if (!/^Sorry I'm late/.test(line)) {
    throw new Error("line must open as an apology for being late");
  }
  // The scene in miniature: an antagonist, a standoff, and a price paid.
  // If a future edit drops one, the line stops painting its picture.
  for (const beat of ["goose", "driveway hostage", "refused all terms", "bread"]) {
    if (!line.includes(beat)) throw new Error(`excuse lost its "${beat}" beat`);
  }
  const words = line.split(/\s+/).length;
  if (words > 26) throw new Error(`excuse runs ${words} words, keep it quotable`);
}

checkExcuse(EXCUSE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
