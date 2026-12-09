import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const joke =
  "The Wi-Fi password is taped under the router \u2014 the note just says 'nice try.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, joke, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort: file is written either way.
}

// One line, one breath: the sticky note promises the password and withholds it.
