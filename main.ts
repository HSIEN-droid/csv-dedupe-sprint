// Harness entry point (program/v1, node22): the house judge compares the
// text each entry writes to /output/entry.txt. The entered text is the
// Node CSV dedupe program itself, kept byte for byte in main.mjs beside
// this file, so this entry point only carries it to the output.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const program = readFileSync(join(botDir, 'main.mjs'), 'utf8');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), program);
