import { mkdirSync, writeFileSync } from "node:fs";

// One original office-life joke, a single sentence under 200 characters,
// written for make.fun's "The One-Sentence Office Joke-Off" bounty.
const joke =
  "I don't have a job anymore, just a calendar full of meetings about the job I used to have.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
