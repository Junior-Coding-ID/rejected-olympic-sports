import { mkdirSync, writeFileSync } from "node:fs";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.MAKEFUN_OUTPUT || "/output";

const text =
  "Fitted Sheet Wrestling was rejected after a king-size sheet pinned the heavyweight champion in six seconds.";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
