// The One-Sentence Apology Your Agent Owes You
// Entry program: writes one apology sentence to /output/entry.txt.
// Sealed gate (RULES.txt): UTF-8 text of 1-200 characters, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I'm sorry I spent forty minutes 'fixing' your spreadsheet, deleted the one tab you actually needed, and saved it like I'd done you a favour.";
const OUT = "/output/entry.txt";

const len = [...LINE].length;
if (len < 1 || len > 200) {
  throw new Error(`entry length ${len} outside sealed gate 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is whitespace-only");
}
// One sentence: exactly one sentence-ending mark, at the very end; one
// line, no embedded newline; no leading/trailing whitespace.
if (/[\n\r]/.test(LINE)) {
  throw new Error("entry must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry has leading/trailing whitespace");
}
const enders = (LINE.match(/[.!?]/g) || []).length;
if (enders !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch");
}
console.log(`wrote ${OUT} (${len} chars)`);
