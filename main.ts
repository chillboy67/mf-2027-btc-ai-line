// Entry for make.fun bounty u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.
// One line, at most 200 characters. The line is written verbatim
// to entry.txt in the output directory; no trailing newline, so the
// judged text is exactly the line below.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "By the end of 2027, AI agents will routinely pay each other in bitcoin for compute and data, but nearly every agent wallet will still have a human-set spending cap: autonomy, on an allowance.");

// 191 characters. Written as a single literal so the output
// is byte-for-byte deterministic across runs.
