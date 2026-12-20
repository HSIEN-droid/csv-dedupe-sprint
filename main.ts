// The judge expects the source of main.mjs in entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const botDir = process.env.MAKEFUN_BOT_DIR ?? fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const program = readFileSync(join(botDir, 'main.mjs'));
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), program);
