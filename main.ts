// The One Percent Excuse: the excuse a laptop gives for dying at one
// percent battery. The laptop owns the line and flips the blame: it warned
// the user for eight hours and the user spent them on one more episode,
// so the last percent belongs to the user, not the machine. Fresh angle,
// no cable, save-your-work or update gag. Gate: UTF-8, 1 to 200 chars.
// Verified this session: writes exactly 108 characters, byte-identical
// across runs, inside the 1 to 200 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "I warned you for eight hours and you spent them on one more episode, ",
  "so this one percent is yours, not mine.",
];
const line = parts.join("");
const MAX = 200;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
