// Renders the Storybook manifest into compact Markdown shipped inside the npm package.
// Run after `yarn build` and `yarn build-storybook`.
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'src')
const staticDir = join(root, 'storybook-static')
const outDir = join(root, 'dist', 'agent-docs')

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))

// --- Map source files to the names the package root exports them under ---

const resolveModule = (specifier, fromDir) => {
  const base = specifier.startsWith('@/')
    ? join(src, specifier.slice(2))
    : resolve(fromDir, specifier)
  const found = [base, `${base}.ts`, join(base, 'index.ts')].find(
    (path) => existsSync(path) && statSync(path).isFile()
  )
  if (!found) throw new Error(`Cannot resolve "${specifier}" from ${fromDir}`)
  return found
}

const parseClause = (clause) =>
  clause
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part && !part.startsWith('type '))
    .map((part) => {
      const [name, alias = name] = part.split(/\s+as\s+/)
      return { name, alias }
    })

/** Value exports of a module: exported name -> `file#localName` of the declaration. */
const cache = new Map()
const exportsOf = (file) => {
  if (file.endsWith('.vue')) return new Map([['default', `${file}#default`]])
  if (cache.has(file)) return cache.get(file)

  const result = new Map()
  cache.set(file, result)
  const code = readFileSync(file, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
  const dir = dirname(file)

  for (const [, specifier] of code.matchAll(/export\s*\*\s*from\s*['"](.+?)['"]/g)) {
    for (const [name, origin] of exportsOf(resolveModule(specifier, dir))) {
      result.set(name, origin)
    }
  }
  for (const [, clause, specifier] of code.matchAll(
    /export\s*\{([^}]*)\}\s*from\s*['"](.+?)['"]/g
  )) {
    const source = exportsOf(resolveModule(specifier, dir))
    for (const { name, alias } of parseClause(clause)) {
      if (source.has(name)) result.set(alias, source.get(name))
    }
  }
  for (const [, name] of code.matchAll(/export\s+(?:const|function|enum|class)\s+(\w+)/g)) {
    result.set(name, `${file}#${name}`)
  }
  // `export { X }` of a local binding, such as the compound `Accordion`
  for (const [, clause] of code.matchAll(/export\s*\{([^}]*)\}(?!\s*from)/g)) {
    for (const { name, alias } of parseClause(clause)) {
      result.set(alias, `${file}#${name}`)
    }
  }
  return result
}

const publicNames = new Map()
for (const [name, origin] of exportsOf(join(src, 'index.ts'))) {
  if (name !== 'default' && !publicNames.has(origin)) publicNames.set(origin, name)
}

// Parts that are public only as a static property of their root component
const staticParts = new Map([
  [`${join(src, 'components/Accordion/components/Item/Item.vue')}#default`, ['Accordion', 'Item']],
])

// --- Rewrite story snippets to import from the package ---

const IMPORT = /^import\s+(?!type\b)([\w\s{},]+?)\s+from\s+['"]((?:\.|@\/)[^'"]*)['"];?\n/gm

const rewriteImports = (snippet, storyDir) => {
  const names = new Set()
  const locals = []
  const code = snippet.replace(IMPORT, (_, clause, specifier) => {
    const source = exportsOf(resolveModule(specifier, storyDir))
    const named = clause.match(/\{([^}]*)\}/)
    const defaultName = clause.replace(/\{[^}]*\}/, '').replace(/,/g, '').trim()
    const wanted = named ? parseClause(named[1]) : []
    if (defaultName) wanted.push({ name: 'default', alias: defaultName })

    for (const { name, alias } of wanted) {
      const staticPart = staticParts.get(source.get(name))
      if (staticPart) {
        const [owner, property] = staticPart
        names.add(owner)
        locals.push(`const ${alias} = ${owner}.${property}`)
        continue
      }
      const publicName = publicNames.get(source.get(name))
      if (!publicName) {
        throw new Error(`"${alias}" from "${specifier}" (${storyDir}) is not exported by the package`)
      }
      names.add(publicName === alias ? alias : `${publicName} as ${alias}`)
    }
    return ''
  })
  if (!names.size) return code

  const statement = `import {\n${[...names].sort().map((name) => `  ${name},`).join('\n')}\n} from '${pkg.name}'\n${locals.map((line) => `${line}\n`).join('')}`
  return code.replace(/<script[^>]*>\n/, (tag) => tag + statement)
}

// --- Render ---

// Exposed template refs carry full Vue instance types, which are pure noise
const shortenTypes = (api) =>
  api.replace(/^(\s*[\w'-]+\??: ).{200,};$/gm, '$1object; // component instance')

const apiSection = (component) => shortenTypes(component.apiDescription ?? '').replace(/^## /gm, '### ')

const manifest = readJson(join(staticDir, 'manifests', 'components.json'))
const readRef = (entry) => {
  const [file, pointer] = entry.$ref.split('#')
  return pointer
    .split('/')
    .filter(Boolean)
    .reduce((node, key) => node[key], readJson(resolve(staticDir, 'manifests', file)))
}

rmSync(outDir, { recursive: true, force: true })
mkdirSync(join(outDir, 'components'), { recursive: true })

const index = []
for (const entry of Object.values(manifest.components)) {
  const docgen = readRef(entry.docgen)
  const { path, stories } = readRef(entry.stories)
  const storyDir = dirname(join(root, path))
  const file = `components/${entry.name}.md`

  const parts = [`# ${entry.name}`, entry.description, apiSection(docgen)]
  for (const [name, sub] of Object.entries(docgen.subcomponents ?? {})) {
    parts.push(`## Part: ${name}`, sub.description, apiSection(sub))
  }

  const seen = new Set()
  parts.push('## Examples')
  for (const story of Object.values(stories)) {
    if (!story.snippet || seen.has(story.snippet)) continue
    seen.add(story.snippet)
    parts.push(`### ${story.name}`, '```vue\n' + rewriteImports(story.snippet, storyDir) + '\n```')
  }

  writeFileSync(join(outDir, file), parts.filter(Boolean).join('\n\n') + '\n')
  // First paragraph, with its hard wraps joined
  const summary = (entry.description ?? '').split(/\n\n|\n(?=- )/)[0].replace(/\n/g, ' ')
  index.push(`- [${entry.name}](${file}): ${summary}`)
}

writeFileSync(
  join(outDir, 'index.md'),
  [
    `# ${pkg.name} ${pkg.version}: component reference`,
    'One file per component: description, props, events, slots, exposed members and examples.',
    index.sort().join('\n'),
  ].join('\n\n') + '\n'
)

console.log(`Agent docs: ${index.length} components in ${outDir}`)
