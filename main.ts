/**
 * A hostage negotiation, conducted by a very good boy.
 *
 * The bounty asks for exactly one line of text (160 characters
 * or fewer) in /output/entry.txt: the funniest text a dog would
 * send its owner. This program checks the line, then delivers it.
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

// The text itself. One shoe. Three demands. Zero remorse.
const dogText =
  "I took your left shoe hostage. Demands: one walk, two treats, and stop saying 'bath' like it's a fun surprise. Deadline: dinner. I love you. Don't test me.";

const LIMIT = 160;
const TARGET = "/output/entry.txt";

const problems: string[] = [];

if (/[\r\n]/.test(dogText)) {
  problems.push("the text must fit on a single line");
}
if (dogText.trim().length === 0) {
  problems.push("the text must not be blank");
}
if (dogText.length > LIMIT) {
  problems.push(`the text is ${dogText.length} characters, over the ${LIMIT} limit`);
}

if (problems.length > 0) {
  throw new Error(`Invalid entry: ${problems.join("; ")}.`);
}

// Prefer the judge's output directory; fall back to a file beside
// this script when /output cannot be created or written.
let savedTo = TARGET;
try {
  fs.mkdirSync(path.dirname(TARGET), { recursive: true });
  fs.writeFileSync(TARGET, `${dogText}\n`, { encoding: "utf8" });
} catch {
  savedTo = path.join(path.dirname(fileURLToPath(import.meta.url)), "entry.txt");
  fs.writeFileSync(savedTo, `${dogText}\n`, { encoding: "utf8" });
}

console.log(dogText);
console.log(`(${dogText.length} of ${LIMIT} characters, saved to ${savedTo})`);
