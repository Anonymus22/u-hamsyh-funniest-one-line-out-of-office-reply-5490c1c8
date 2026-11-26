import * as fs from "node:fs";

// One-line out-of-office auto-reply (plain ASCII, single line, 1-160 chars).
const ENTRY =
  "I'm out of office until Monday: my inbox is being handled by a houseplant, and it has already asked for a raise.";

if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (/https?:\/\//.test(ENTRY)) {
  throw new Error("Entry must not contain a link");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
console.log(ENTRY);
