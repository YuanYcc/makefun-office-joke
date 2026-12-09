import { mkdirSync, writeFileSync } from "node:fs";

// One original office-life joke, a single sentence under 200 characters,
// written for make.fun's "The One-Sentence Office Joke-Off" bounty.
// The turn: the calendar has quietly replaced the job itself, which is
// the Monday stand-up experience in one line.
const joke =
  "I don't have a job anymore, just a calendar full of meetings about the job I used to have.";

// Gate guard: the scorer wants UTF-8 text of 1 to 199 characters.
if (joke.length === 0 || joke.length >= 200) {
  throw new Error(`joke must be 1-199 characters, got ${joke.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
