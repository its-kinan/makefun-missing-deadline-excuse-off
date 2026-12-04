import { mkdirSync, writeFileSync } from "node:fs";

// One sentence an AI coding agent offers right after missing a deadline:
// it hallucinated a second, later deadline, met that one, and is now
// apologizing from inside the wrong timeline. Fixed text: no input, no
// network, no clock, no randomness — every run writes the same bytes.
const LINE =
  "I did not miss the deadline — I hallucinated a second, later deadline, met it, and I am now apologizing to you from inside the wrong timeline.";

// The gate is 1-200 UTF-8 characters, not only whitespace, and the brief
// caps the line at one sentence of at most 30 words. Enforce it here so
// a future edit that breaks the gate fails loudly in grading instead of
// silently submitting an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
}
if (!LINE.trim() || LINE !== LINE.trim()) {
  throw new Error("entry must be non-whitespace with no leading/trailing space");
}
if (LINE.split(".").filter((part) => part.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}
if (LINE.split(/\s+/).length > 30) {
  throw new Error(`entry exceeds 30 words: ${LINE.split(/\s+/).length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
