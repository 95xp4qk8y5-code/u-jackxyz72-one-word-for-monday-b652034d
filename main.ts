import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_CHARS = 20;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MONDAY_WORD = 'Dawnday';

const charCount = [...MONDAY_WORD].length;
const byteCount = Buffer.byteLength(MONDAY_WORD, 'utf8');
if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  byteCount > MAX_CHARS ||
  MONDAY_WORD.trim().length === 0 ||
  /\s/.test(MONDAY_WORD)
) {
  throw new RangeError(`Invalid one-word Monday name (chars=${charCount}, bytes=${byteCount}, max=${MAX_CHARS})`);
}

mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, MONDAY_WORD, { encoding: 'utf8', mode: 0o644 });
chmodSync(outPath, 0o644);
if (readFileSync(outPath, 'utf8') !== MONDAY_WORD) {
  throw new Error('Output readback verification failed');
}
