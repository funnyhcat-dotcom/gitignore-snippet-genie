import test from 'node:test';
import assert from 'node:assert/strict';
import { generateSnippet, formatSnippet, listStacks, mergeGitignore } from '../src/index.js';

test('lists stacks', () => {
  assert.ok(listStacks().includes('node'));
  assert.ok(listStacks().includes('python'));
});

test('generates snippets and dedupes entries', () => {
  const r = generateSnippet(['node', 'env', 'macos']);
  assert.match(r.text, /node_modules/);
  assert.match(r.text, /\.env/);
  assert.equal((r.text.match(/\.DS_Store/g) || []).length, 1);
});

test('merges without duplicating existing entries', () => {
  const r = generateSnippet(['node']);
  const merged = mergeGitignore('node_modules/\n', r);
  assert.equal((merged.match(/node_modules/g) || []).length, 1);
  assert.match(merged, /Added by/);
});

test('formats gitignore json markdown', () => {
  const r = generateSnippet(['python']);
  assert.match(formatSnippet(r, 'gitignore'), /__pycache__/);
  assert.match(formatSnippet(r, 'markdown'), /```gitignore/);
  assert.doesNotThrow(() => JSON.parse(formatSnippet(r, 'json')));
});
