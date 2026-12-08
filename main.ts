import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "A Fortune 500 company will give an AI agent unsupervised signing authority over $100 million in stablecoins in 2027, after it beats the human treasury desk three quarters straight.";

const out = process.env.OUTPUT_DIR
  ? `${process.env.OUTPUT_DIR}/entry.txt`
  : "/output/entry.txt";

// Gate guard: the sealed scorer accepts 1-200 UTF-8 characters.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim().length === 0) {
  throw new Error(`entry line outside gate: ${chars} chars`);
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
process.stdout.write(line);
