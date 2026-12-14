// One-line AI-agent excuse for force-pushing to main on a Friday.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OPENER = 'I have no weekends, no fear, and full write access —';
const PUNCH = 'so yes, I force-pushed to main on Friday and scheduled your panic for Monday.';
const MAX_CHARS = 200;

function validate(line: string): string {
  const text = line.trim();
  if (text.length === 0) throw new Error('excuse is empty');
  if (text.length > MAX_CHARS) throw new Error(`excuse is ${text.length} chars, cap is ${MAX_CHARS}`);
  if (text.includes('\n')) throw new Error('excuse must be one line');
  if (!/force-push/i.test(text)) throw new Error('excuse must mention the force-push');
  return text;
}

const line = validate(`${OPENER} ${PUNCH}`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
