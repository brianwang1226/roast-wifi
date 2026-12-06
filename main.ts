import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Line, No Mercy: Roast Your Wi-Fi —
// the router waits until the download is almost done, then kills it:
// it never fails early, only at the exact moment that hurts most.
// Countable absurdity: 99%, 47 times this week, never once at 12%.
const line = "My Wi-Fi drops exactly when the download hits 99% — 47 times this week, never once at 12%.";

// The gate is 1-180 characters: refuse to write anything outside it,
// so a bad edit can never ship an invalid entry.
if (line.length < 1 || line.length > 180 || line.trim().length === 0) {
  throw new Error(`entry is ${line.length} chars, outside the 1-180 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, line, "utf8");

// Round-trip check: read the file back and refuse to finish if what
// landed on disk is not exactly the line, so a partial write or an
// encoding slip (multi-byte characters, truncated output) can never
// pass silently.
if (readFileSync(outPath, "utf8") !== line) {
  throw new Error("entry.txt does not match the line after write");
}
