// Fridge at Midnight entry: writes one funny sentence.
// Revised: leftovers-forgiveness angle, interrogation light payoff.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Opening the fridge at midnight is just checking whether the leftovers have forgiven me yet, and the light always answers like an interrogation.";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry ready: ${line.length} characters`);
