// The Houseplant's Complaint, One Line — entry program.
// Writes one text message (17 words) to /output/entry.txt.
// The plant's voice: a week without water, and the owner came home
// with a replacement. Deadpan, no plea, no pun, strongest word last.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "You left for a week and came back with a new plant. I'm still here. Dying. Politely.";

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) return join(envDir, "entry.txt");
  const envPath = process.env.OUTPUT_PATH;
  if (envPath) return envPath;
  const arg = process.argv[2];
  if (arg) {
    const p = isAbsolute(arg) ? arg : resolve(arg);
    // An existing directory takes entry.txt inside it; anything else is
    // used as the file path itself (never join a file path under a dir).
    if (existsSync(p) && statSync(p).isDirectory()) return join(p, "entry.txt");
    return p;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
