# gitignore-snippet-genie

Generate practical `.gitignore` snippets by tech stack.

This tiny zero-dependency CLI is a quick way to bootstrap ignore rules for Node, Python, Docker, Java, Go, Rust, OS files, env files, and more.

## Quick start

```bash
npx gitignore-snippet-genie node env macos
```

```bash
# list available stacks
npx gitignore-snippet-genie --list

# merge into existing .gitignore
npx gitignore-snippet-genie node python env --merge .gitignore -o .gitignore

# Markdown snippet for docs
npx gitignore-snippet-genie node --format markdown
```

## Stacks

`base`, `node`, `python`, `env`, `docker`, `java`, `go`, `rust`, `macos`, `windows`

## License

MIT
