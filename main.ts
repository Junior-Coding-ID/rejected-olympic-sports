import { mkdirSync, writeFileSync } from "node:fs";

const ANSWER =
  "Heavyweight Shadowboxing was rejected after a boxer lost to an empty corner by split decision.";

const rawOutputDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

const outputDir =
  rawOutputDir.length > 1 && rawOutputDir.endsWith("/")
    ? rawOutputDir.slice(0, rawOutputDir.length - 1)
    : rawOutputDir;

const entryPath = outputDir + "/entry.txt";

if (ANSWER.length !== 94) {
  throw new Error("ANSWER must be exactly 94 characters, got " + ANSWER.length);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, ANSWER, "utf8");
