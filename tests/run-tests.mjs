import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)));
const files = [];

function collect(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) collect(fullPath);
    else if (entry.isFile() && entry.name.endsWith('.test.mjs')) files.push(fullPath);
  }
}

collect(root);
files.sort();

if (files.length === 0) {
  process.stderr.write('No test files were discovered.\n');
  process.exit(1);
}

process.stdout.write(`Running ${files.length} test files.\n`);
const result = spawnSync(process.execPath, ['--test', ...files], {
  cwd: path.resolve(root, '..'),
  stdio: 'inherit'
});

if (result.error) {
  process.stderr.write(`${result.error.message}\n`);
  process.exit(1);
}
process.exit(result.status ?? 1);
