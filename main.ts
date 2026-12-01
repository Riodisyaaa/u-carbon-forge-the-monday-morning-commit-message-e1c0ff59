import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, in the voice of a git commit message, explaining why
// production broke on Monday morning. A plain string constant: the output
// must be byte-identical on every run.
const ENTRY =
  "fix: production broke Monday because Friday's deploy passed every test except the one where a user logs in";

// No trailing newline: the file holds exactly the sentence, nothing more.
// The gate allows 1-200 characters; this entry is 106 characters.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
