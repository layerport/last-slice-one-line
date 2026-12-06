// SPDX-License-Identifier: MIT
// Last Slice, One Line — entry for make.fun bounty
// u-adzinsyariif-last-slice-one-line-12be72c5
// The one-liner, spoken by the last slice of pizza left in the box.
// 132 characters, no trailing newline in the output file.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Seven of us went in, seven got eaten, and now I'm alone in the dark with the fridge light as my only witness — I'm pressing charges.";

// The program is fully deterministic: no network, no randomness, no clock.
// It writes exactly LINE to <output dir>/entry.txt, with no trailing
// newline and mode 0644, so the gate sees 132 characters of UTF-8 text.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, { encoding: "utf8", mode: 0o644 });
// writeFileSync's mode is masked by the process umask, so set it explicitly.
chmodSync(join(outDir, "entry.txt"), 0o644);
