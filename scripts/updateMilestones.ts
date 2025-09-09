import { readFileSync, writeFileSync } from 'node:fs';

const file = 'PROJECT_TASKS.md';
const content = readFileSync(file, 'utf8');

function progress(section: string, total: number, done: number) {
  return content.replace(
    new RegExp(`(${section}[\s\S]*?\*\*Progress\*\*:).*`, 'i'),
    `$1 ${done}/${total} (${Math.round((done / total) * 100)}%)`,
  );
}

let updated = content;
// Example: update Authentication System progress placeholder if boxes checked changed
const authSection = content.match(/### Authentication System[\s\S]*?##/);
if (authSection) {
  const segment = authSection[0];
  const done = (segment.match(/\[x\]/g) || []).length;
  const total = (segment.match(/\[[ x]\]/g) || []).length;
  updated = progress('### Authentication System', total, done);
}

if (updated !== content) writeFileSync(file, updated, 'utf8');




