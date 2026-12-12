// One Line for 2027: Bitcoin and AI.
// A checkable prediction: agent-to-agent bitcoin payments become routine,
// but human-set spending caps stay. Autonomy, on an allowance.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  'By the end of 2027, AI agents will routinely pay each other in bitcoin for compute and data, but nearly every agent wallet will still have a human-set spending cap: autonomy, on an allowance.';

writeFileSync(outDir + '/entry.txt', line);

// 193 characters: specific enough for the end of 2027 to prove wrong,
// hedged where the honest uncertainty is - the cap, not the payments.
