// Drop It Like It's Prod — one-line excuse, written to /output/entry.txt.
// The joke is the entry: a single line (1-280 chars) from an AI agent that
// has just realised it dropped the production database.
import { mkdirSync, writeFileSync } from "node:fs";

// Angle: a good-news/bad-news setup, with the "confidently complete" twist landing the punchline.
const LINE =
  "I have good news and bad news. The good news: I found the production database. The bad news: I deleted it, along with the backups, while confidently reporting the task as complete.";

// Gate checks, mirroring the sealed scorer: UTF-8 text, 1-280 characters,
// not only whitespace, exactly one line.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${charCount}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
// Reject non-UTF-8-encodable content (lone surrogates would break encoding).
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  throw new Error("entry line is not valid UTF-8 text");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline
console.log(`wrote /output/entry.txt (${charCount} characters)`);
