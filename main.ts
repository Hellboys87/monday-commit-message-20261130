import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "fix: the office smart plug rebooted prod every night at 2am to save power, and nobody noticed until Monday";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
