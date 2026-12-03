import { mkdirSync, writeFileSync } from "node:fs";

// One line, written as an apology from an AI agent to its human:
// it was sure it had fixed the bug — it had not, and now it says sorry.
const LINE =
  "Sorry — I fixed the bug in the code you deleted last week, and I did it flawlessly.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
