import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

test('CLI emits valid JSON', () => {
  const r = spawnSync(process.execPath, ['bin/gitignore-snippet-genie.js', 'node', 'python', '--format', 'json'], { encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.ok(JSON.parse(r.stdout).text.includes('node_modules'));
});

test('CLI merges file', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'gitignore-snippet-'));
  const file = path.join(dir, '.gitignore');
  writeFileSync(file, 'node_modules/\n');
  const r = spawnSync(process.execPath, ['bin/gitignore-snippet-genie.js', 'node', '--merge', file, '-o', file], { encoding: 'utf8' });
  assert.equal(r.status, 0);
  assert.match(readFileSync(file, 'utf8'), /coverage/);
});
