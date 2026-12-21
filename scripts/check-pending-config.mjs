import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KEYS = [
  'TOKEN_ATTEMPT_LIMIT',
  'PHOTO_MAX_BYTES',
  'PHOTO_ALLOWED_TYPES',
  'PHOTO_RETENTION_DAYS',
  'GOOGLE_SESSION_HOURS',
  'GOOGLE_ALLOWED_EMAIL',
];

const example = await readFile(path.join(ROOT, 'api/.env.example'), 'utf8');
const violations = [];

for (const key of KEYS) {
  const match = example.match(new RegExp(`^${key}=(.*)$`, 'm'));
  if (!match) {
    violations.push(`api/.env.example: falta ${key}`);
  } else if (match[1].trim() !== '') {
    violations.push(`api/.env.example: ${key} tem valor commitado`);
  }
}

const tracked = execFileSync(
  'git',
  ['ls-files', '-co', '--exclude-standard', '-z'],
  {
    cwd: ROOT,
    encoding: 'utf8',
  },
)
  .split('\0')
  .filter(Boolean);

const ASSIGNMENT = new RegExp(
  `\\b(${KEYS.join('|')})\\s*[:=]\\s*['"]?([^'"\\s#]+)`,
);

for (const file of tracked) {
  if (file === 'api/.env.example' || file.endsWith('.lock')) {
    continue;
  }
  if (!/\.(ts|js|mjs|json|yml|yaml|md|sql|example)$/.test(file)) {
    continue;
  }

  const text = await readFile(path.join(ROOT, file), 'utf8');
  for (const line of text.split('\n')) {
    const match = line.match(ASSIGNMENT);
    if (!match) {
      continue;
    }
    const value = match[2];
    if (
      value === 'undefined' ||
      value.startsWith('env.') ||
      value.startsWith('process.env') ||
      value === 'from-env'
    ) {
      continue;
    }
    violations.push(`${file}: ${match[1]} tem valor ${value}`);
  }
}

if (violations.length) {
  console.error('Pending config check failed:');
  for (const violation of violations) {
    console.error(`- ${violation}`);
  }
  process.exit(1);
}

console.log('Pending config check passed.');
