import * as fs from "node:fs";
import * as path from "node:path";

const joke = "I pushed to prod on Friday at 4:59 PM — the deploy rolled back in five minutes, and my weekend beat it by one.";

// The entry must be exactly one non-blank line of at most 140 characters.
if (joke.length > 140 || joke.trim() === "" || joke.includes("\n")) {
  throw new Error(`Invalid joke: must be one non-blank line of at most 140 characters (got ${joke.length}).`);
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), joke + "\n", "utf8");
