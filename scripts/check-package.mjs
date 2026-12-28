/* global process */
// Fails when the built package misses a declared entry point or ships broken agent docs.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const errors = []

const targets = Object.values(pkg.exports).flatMap((entry) =>
  typeof entry === 'string' ? [entry] : Object.values(entry)
)
for (const target of [...targets, './AGENTS.md', './dist/agent-docs/index.md']) {
  if (!existsSync(join(root, target))) errors.push(`missing file: ${target}`)
}

const docsDir = join(root, 'dist', 'agent-docs', 'components')
const docs = existsSync(docsDir) ? readdirSync(docsDir) : []
if (!docs.length) errors.push('no component docs')

const published = new Set(Object.keys(await import(pathToFileURL(join(root, 'dist', 'index.js')))))

for (const name of docs) {
  const text = readFileSync(join(docsDir, name), 'utf8')
  if (/from\s+['"](\.|@\/)/.test(text)) errors.push(`${name}: relative import`)
  if (/\/Users\/|\/home\//.test(text)) errors.push(`${name}: local absolute path`)

  const imports = text.matchAll(new RegExp(`import\\s*\\{([^}]*)\\}\\s*from\\s*['"]${pkg.name}['"]`, 'g'))
  for (const [, clause] of imports) {
    for (const part of clause.split(',')) {
      const imported = part.trim().split(/\s+as\s+/)[0]
      if (imported && !published.has(imported)) errors.push(`${name}: "${imported}" is not exported`)
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`Package OK: ${targets.length} entry targets, ${docs.length} component docs`)
