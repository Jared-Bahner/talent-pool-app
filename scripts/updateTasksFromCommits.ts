import { readFileSync, writeFileSync } from 'node:fs';

const file = 'PROJECT_TASKS.md';
const content = readFileSync(file, 'utf8');
const commitMsg = process.env.GIT_COMMIT_MSG ?? '';

const mappings: Record<string, RegExp> = {
  'Project initialization': /chore:\s*init/i,
  'Tailwind setup': /feat:\s*tailwind|chore:\s*tailwind/i,
  'Prisma schema and seed': /feat:\s*prisma|chore:\s*prisma/i,
  'Auth baseline': /feat:\s*auth|chore:\s*auth/i,
  'API skeletons': /feat:\s*api|chore:\s*api/i,
};

let updated = content;
for (const [task, regex] of Object.entries(mappings)) {
  if (regex.test(commitMsg)) {
    const pattern = new RegExp(`- \[ \] ${task}`, 'i');
    updated = updated.replace(pattern, `- [x] ${task} - (auto)`);
  }
}

if (updated !== content) {
  writeFileSync(file, updated, 'utf8');
}




