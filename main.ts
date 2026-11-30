import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "fix: the office smart plug rebooted prod at 2am every night to save power, and Monday is when someone finally looked";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
