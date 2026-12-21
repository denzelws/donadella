import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TARGETS = ['api/fixtures'];
const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const PHONE = /\b\d{10,11}\b/g;
const ALLOWED_EMAIL = /^cliente\.ficcao\+\d+@example\.test$/i;
const ALLOWED_PHONE = /^1190000000\d$/;

async function walk(dir, files = []) {
  let entries = [];
  try {
    entries = await readdir(dir);
  } catch {
    return files;
  }

  for (const entry of entries) {
    const full = path.join(dir, entry);
    const info = await stat(full);
    if (info.isDirectory()) {
      if (entry === 'node_modules' || entry === 'dist') {
        continue;
      }
      await walk(full, files);
    } else if (/\.(json|ts|mjs|md|txt)$/.test(entry)) {
      files.push(full);
    }
  }

  return files;
}

const violations = [];

for (const target of TARGETS) {
  const files = await walk(path.join(ROOT, target));
  for (const file of files) {
    const text = await readFile(file, 'utf8');
    for (const email of text.match(EMAIL) ?? []) {
      if (!ALLOWED_EMAIL.test(email)) {
        violations.push(`${path.relative(ROOT, file)}: email ${email}`);
      }
    }
    for (const phone of text.match(PHONE) ?? []) {
      if (!ALLOWED_PHONE.test(phone)) {
        violations.push(`${path.relative(ROOT, file)}: phone ${phone}`);
      }
    }
  }
}

if (violations.length) {
  console.error('Non-fictitious fixture data found:');
  for (const violation of violations) {
    console.error(`- ${violation}`);
  }
  process.exit(1);
}

console.log('Fictitious fixture check passed.');
