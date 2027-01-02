import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()

function walk(dir, hits) {
  if (!statSync(dir, { throwIfNoEntry: false })) return
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    const stat = statSync(path)
    if (stat.isDirectory()) walk(path, hits)
    else hits.push(path)
  }
}

function addClasses(text, classes) {
  for (const match of text.matchAll(/class(?:Name)?=(?:\{)?["'`]([^"'`]+)["'`]/g)) {
    for (const token of match[1].split(/\s+/)) if (token) classes.add(token)
  }
  for (const match of text.matchAll(/classList\.(?:add|remove|toggle|contains)\(([^)]*)\)/g)) {
    for (const token of match[1].matchAll(/["'`]([^"'`]+)["'`]/g)) {
      for (const name of token[1].split(/\s+/)) if (name) classes.add(name)
    }
  }
}

function splitBlocks(css) {
  const blocks = []
  let i = 0
  while (i < css.length) {
    while (i < css.length && /\s/.test(css[i])) i += 1
    if (i >= css.length) break
    if (css.startsWith('/*', i)) {
      const end = css.indexOf('*/', i + 2)
      i = end < 0 ? css.length : end + 2
      continue
    }
    const brace = css.indexOf('{', i)
    if (brace < 0) break
    let depth = 0
    let j = brace
    while (j < css.length) {
      if (css[j] === '{') depth += 1
      else if (css[j] === '}') {
        depth -= 1
        if (depth === 0) {
          j += 1
          break
        }
      }
      j += 1
    }
    blocks.push(css.slice(i, j))
    i = j
  }
  return blocks
}

function keep(css, classes) {
  const out = []
  for (const block of splitBlocks(css)) {
    const head = block.slice(0, block.indexOf('{')).trim()
    if (head.startsWith('@media') || head.startsWith('@supports') || head.startsWith('@layer')) {
      const inner = block.slice(block.indexOf('{') + 1, block.lastIndexOf('}'))
      const kept = keep(inner, classes)
      if (kept.trim()) out.push(`${head}{${kept}}`)
    } else if (
      head.startsWith('@keyframes') ||
      head.startsWith('@font-face') ||
      head.startsWith('@property')
    ) {
      out.push(block)
    } else {
      const selectors = [...head.matchAll(/\.((?:\\.|[A-Za-z0-9_-])+)/g)].map((match) =>
        match[1].replace(/\\(.)/g, '$1')
      )
      if (selectors.length === 0 || selectors.some((name) => classes.has(name))) out.push(block)
    }
  }
  return out.join('')
}

const classes = new Set()
const source = []
walk(join(root, 'app'), source)
walk(join(root, 'components'), source)
for (const path of source) {
  if (/\.(tsx|ts|jsx|js|css)$/.test(path)) addClasses(readFileSync(path, 'utf8'), classes)
}
const htmlFiles = []
walk(join(root, '.next/server'), htmlFiles)
for (const path of htmlFiles) {
  if (path.endsWith('.html')) addClasses(readFileSync(path, 'utf8'), classes)
}

const cssFiles = []
walk(join(root, '.next/static'), cssFiles)
let before = 0
let after = 0
for (const path of cssFiles) {
  if (!path.endsWith('.css')) continue
  const css = readFileSync(path, 'utf8')
  const purged = keep(css, classes)
  before += css.length
  after += purged.length
  writeFileSync(path, purged)
}
console.log(`purge-unused-css ${before} -> ${after} bytes across ${cssFiles.filter((path) => path.endsWith('.css')).length} files`)
