// The Funniest One-Line Excuse for Forgetting a Birthday — make.fun entry.
// Final: early card, "somewhere safe", witness protection punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I didn't forget your birthday — I bought your card in March, put it somewhere safe, and it's now in witness protection with my spare keys and every good pen I've ever owned.";

if (excuse.length > 200 || excuse.includes("\n")) {
  throw new Error("entry must be one line of at most 200 characters");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, excuse + "\n", "utf8");
console.log(excuse);
