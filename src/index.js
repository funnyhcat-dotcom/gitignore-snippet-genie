export const SNIPPETS = {
  base: ['# OS/editor', '.DS_Store', 'Thumbs.db', '.idea/', '.vscode/', '', '# Logs', '*.log', 'logs/'],
  node: ['# Node', 'node_modules/', 'npm-debug.log*', 'yarn-debug.log*', 'pnpm-debug.log*', '.npm/', '.pnpm-store/', 'coverage/', 'dist/', 'build/', '.next/', '.nuxt/', '.svelte-kit/'],
  python: ['# Python', '__pycache__/', '*.py[cod]', '.pytest_cache/', '.mypy_cache/', '.ruff_cache/', '.venv/', 'venv/', 'dist/', 'build/', '*.egg-info/'],
  env: ['# Env files', '.env', '.env.*', '!.env.example'],
  docker: ['# Docker', '.dockerignore', 'docker-compose.override.yml'],
  java: ['# Java', 'target/', '*.class', '*.jar', '.gradle/', 'build/', 'out/'],
  go: ['# Go', 'bin/', '*.test', 'coverage.out'],
  rust: ['# Rust', 'target/', 'Cargo.lock'],
  macos: ['# macOS', '.DS_Store', '.AppleDouble', '.LSOverride'],
  windows: ['# Windows', 'Thumbs.db', 'Desktop.ini', '$RECYCLE.BIN/']
};

export function listStacks() { return Object.keys(SNIPPETS).sort(); }

export function generateSnippet(stacks = ['base'], options = {}) {
  const selected = normalizeStacks(stacks);
  const lines = [];
  for (const stack of selected) {
    if (!SNIPPETS[stack]) continue;
    lines.push(...SNIPPETS[stack], '');
  }
  const seen = new Set();
  const deduped = [];
  for (const line of lines) {
    const key = line.trim();
    if (key && !key.startsWith('#')) {
      if (seen.has(key)) continue;
      seen.add(key);
    }
    if (line === '' && deduped[deduped.length - 1] === '') continue;
    deduped.push(line);
  }
  while (deduped[deduped.length - 1] === '') deduped.pop();
  return { stacks: selected, lines: deduped, text: deduped.join('\n') + '\n' };
}

function normalizeStacks(stacks) {
  const selected = stacks.length ? stacks : ['base'];
  return [...new Set(selected.flatMap(s => String(s).split(',')).map(s => s.trim().toLowerCase()).filter(Boolean))];
}

export function mergeGitignore(existing, snippet) {
  const lines = String(existing || '').split(/\r?\n/);
  const existingSet = new Set(lines.map(l => l.trim()).filter(Boolean));
  const add = snippet.lines.filter(line => !line.trim() || line.trim().startsWith('#') || !existingSet.has(line.trim()));
  const prefix = existing.trim() ? existing.trimEnd() + '\n\n' : '';
  return prefix + '# Added by gitignore-snippet-genie\n' + add.join('\n').trimEnd() + '\n';
}

export function formatSnippet(result, format = 'gitignore') {
  if (format === 'json') return `${JSON.stringify(result, null, 2)}\n`;
  if (format === 'markdown') return `# .gitignore snippet\n\nStacks: ${result.stacks.join(', ')}\n\n\`\`\`gitignore\n${result.text}\`\`\`\n`;
  return result.text;
}
