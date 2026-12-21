import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TRACKED = execFileSync(
  'git',
  ['ls-files', '-co', '--exclude-standard', '-z'],
  {
    cwd: ROOT,
    encoding: 'utf8',
  },
)
  .split('\0')
  .filter(Boolean);

const FORBIDDEN_NAMES = /(^|\/)\.env(\.|$)/;
const SECRET_PATTERNS = [
  /-----BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY-----/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bghp_[A-Za-z0-9]{20,}\b/,
  /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/,
];

const violations = [];

for (const file of TRACKED) {
  if (FORBIDDEN_NAMES.test(file) && !file.endsWith('.env.example')) {
    violations.push(`${file}: arquivo de ambiente rastreado`);
    continue;
  }

  if (!/\.(ts|js|mjs|json|yml|yaml|md|sql|example|txt|css|html)$/.test(file)) {
    continue;
  }

  const text = await readFile(path.join(ROOT, file), 'utf8');
  for (const pattern of SECRET_PATTERNS) {
    if (pattern.test(text)) {
      violations.push(`${file}: padrão de segredo`);
    }
  }
}

if (violations.length) {
  console.error('Secret scan failed:');
  for (const violation of violations) {
    console.error(`- ${violation}`);
  }
  process.exit(1);
}

console.log('Secret scan passed.');
