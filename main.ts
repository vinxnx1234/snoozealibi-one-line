const entry = "SnoozeAlibi turns a disastrous morning into one boss-ready excuse in 8 seconds—pick traffic, toddler or rogue Roomba, preview, and send before coffee cools.";
import { mkdirSync, writeFileSync } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n");
console.log(entry);
