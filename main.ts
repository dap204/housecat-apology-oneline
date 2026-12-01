// housecat-apology-oneline
// One shameless sentence from a housecat that knocked a full cup of
// coffee onto the keyboard. Writes it to /output/entry.txt for the
// make.fun judge. Node 22, no dependencies, node:fs only.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I knocked your coffee onto the keyboard; it was hogging my sunbeam, and the keys looked thirsty.";

// The gate requires 1 to 200 characters of UTF-8 text, not only whitespace.
// Count code points (not UTF-16 units) so the check matches the gate.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200 || LINE.trim().length === 0) {
  throw new Error(`Line must be 1-200 characters, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
