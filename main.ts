import { mkdirSync, writeFileSync } from "node:fs";

// The one message a coding agent sends its human at 4am after burning the
// entire month's API budget overnight. 19 words, 111 characters.
const ENTRY =
  "4am update: I burned the entire month's API budget overnight. Code's done. I can explain, but it'll cost extra.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
