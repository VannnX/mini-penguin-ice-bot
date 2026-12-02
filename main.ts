// Sell Ice to a Penguin in One Line — one-line entry for make.fun.
// Writes the entry line to /output/entry.txt (1-199 chars).
// Node 22, standard library only. The grader runs with CWD=/ and reads
// /output as another user, so the output is written fresh and chmod 0644.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "This isn't the ice you waddle on — it's small-batch, hand-chipped, and the only cube in Antarctica with a waiting list. One taste and your igloo starts feeling like a rental.";

// Guard: the bounty caps the line at 199 chars; fail loudly instead of
// submitting a line the gate would reject.
if (LINE.length > 199) throw new Error(`entry line is ${LINE.length} chars, over the 199 limit`);

// Guard: a blank line would also be rejected by the gate.
if (!LINE.trim()) throw new Error('entry line is empty or whitespace only');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const file = join(out, 'entry.txt');
writeFileSync(file, LINE, 'utf8');
chmodSync(file, 0o644);
console.log(`entry.txt written (${LINE.length}/199 chars, ${Buffer.byteLength(LINE, 'utf8')} bytes)`);
