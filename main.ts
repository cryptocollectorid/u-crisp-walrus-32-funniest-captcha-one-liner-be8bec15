// Funniest CAPTCHA One-Liner — make.fun entry
// Writes one single-line CAPTCHA challenge to /output/entry.txt.
// The gate requires 1-200 UTF-8 characters, not only whitespace.
// The judge compares entries pairwise: the line must be the machine's own
// voice — polite, suspicious, faintly smug — and land on first read with a
// real twist, not a riddle.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: fake-polite ("Please..."), suspicious (demands proof), faintly
// smug (it already decided). The twist: the human's exasperated sigh — the
// very reaction to being doubted — is itself the proof of humanity. It lands
// on the human it is aimed at, in one breath, with no warm-up.
// Revised: dropped "honestly," — the smugness lands harder without the
// filler word, and the shorter line hits faster on first read.
const ENTRY = "Please click every traffic light to prove you're human \u2014 though the sigh you just gave us already did.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
