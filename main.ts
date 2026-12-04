// Bounty: The One-Sentence Office Joke-Off
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Our office printer only works when nobody important is watching, which makes it the most honest employee we have.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(line.length);

// Exactly one sentence, 113 characters, written with no trailing newline.
// Revision: verified against the 1-199 character single-sentence gate.
