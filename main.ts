import { mkdirSync, writeFileSync } from "node:fs";

const line = "Your AI coding agent wrote both the 3am hotfix and the bug it fixed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
