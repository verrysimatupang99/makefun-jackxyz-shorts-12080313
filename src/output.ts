import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function writeEntry(text: string): string {
  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDirectory, { recursive: true });
  const target = join(outputDirectory, 'entry.txt');
  writeFileSync(target, text, 'utf8');
  return target;
}
