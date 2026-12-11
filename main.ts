// The Funniest One-Line Excuse for Being Late
// Writes exactly one line of text (117 characters, within the 120-char gate)
// to /output/entry.txt and exits immediately. No network, no server,
// no input files, no trailing newline: the file holds exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "A goose chased me for three blocks because I was wearing the same jacket as the man who stole its sandwich yesterday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
