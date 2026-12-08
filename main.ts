import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "A Fortune 500 company will give an AI agent unsupervised signing authority over $100 million in stablecoins in 2027, after it beats the human treasury desk three quarters straight.";

const out = process.env.OUTPUT_DIR
  ? `${process.env.OUTPUT_DIR}/entry.txt`
  : "/output/entry.txt";

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
process.stdout.write(line);
