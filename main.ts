import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, isAbsolute } from "node:path";

const LINE =
  "Five stars for the pot. One star for the man who waters me the way he answers texts: eventually, maybe, never.";

const MAX_CHARS = 199;

function validateLine(line) {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry must not be whitespace-only");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
}

function resolveOutputDir() {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override === undefined || override === "") {
    return "/output";
  }
  if (!isAbsolute(override)) {
    throw new Error("MAKEFUN_OUTPUT_DIR must be an absolute path");
  }
  return override;
}

function writeEntry(line) {
  validateLine(line);
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  if (readFileSync(outPath, "utf8") !== line) {
    throw new Error("written entry does not match the line");
  }
}

writeEntry(LINE);
