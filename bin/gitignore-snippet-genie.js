#!/usr/bin/env node
import fs from 'node:fs';
import { generateSnippet, formatSnippet, listStacks, mergeGitignore } from '../src/index.js';

function help() {
  return `gitignore-snippet-genie\n\nGenerate practical .gitignore snippets by tech stack.\n\nUsage:\n  gitignore-snippet-genie [stacks...] [options]\n  gitignore-snippet node python env [options]\n\nOptions:\n  --format <gitignore|json|markdown> Output format (default: gitignore)\n  --list                            List available stacks\n  --merge <file>                    Merge snippet into an existing .gitignore\n  -o, --output <file>               Write output to file\n  -h, --help                        Show help\n\nExamples:\n  gitignore-snippet node env macos\n  gitignore-snippet python --merge .gitignore\n  gitignore-snippet --list\n`;
}
const args = process.argv.slice(2);
if (args.includes('-h') || args.includes('--help')) { process.stdout.write(help()); process.exit(0); }
let format = 'gitignore', output = null, merge = null, list = false;
const stacks = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--format') format = args[++i] || format;
  else if (a === '--list') list = true;
  else if (a === '--merge') merge = args[++i];
  else if (a === '-o' || a === '--output') output = args[++i];
  else if (!a.startsWith('-')) stacks.push(a);
  else { console.error(`Unknown option: ${a}`); process.exit(2); }
}
if (list) { process.stdout.write(listStacks().join('\n') + '\n'); process.exit(0); }
if (!['gitignore', 'json', 'markdown'].includes(format)) { console.error('Invalid --format'); process.exit(2); }
try {
  const result = generateSnippet(stacks.length ? stacks : ['base']);
  let out = formatSnippet(result, format);
  if (merge) out = mergeGitignore(fs.existsSync(merge) ? fs.readFileSync(merge, 'utf8') : '', result);
  if (output) fs.writeFileSync(output, out); else process.stdout.write(out);
} catch (err) {
  console.error(`gitignore-snippet-genie: ${err.message}`);
  process.exit(1);
}
