import { spawn } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()

function classesIn(html) {
  const classes = new Set()
  for (const match of html.matchAll(/class="([^"]*)"/g)) {
    for (const token of match[1].split(/\s+/)) if (token) classes.add(token)
  }
  return classes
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

function walk(dir, hits) {
  if (!existsSync(dir)) return
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    const stat = statSync(path)
    if (stat.isDirectory()) walk(path, hits)
    else hits.push(path)
  }
}

function findHtml(locale) {
  const candidates = [
    join(root, '.next/server/app', `${locale}.html`),
    join(root, '.next/server/app', locale, 'index.html'),
    join(root, '.next/server/pages', `${locale}.html`),
  ]
  for (const path of candidates) {
    if (existsSync(path)) return readFileSync(path, 'utf8')
  }
  const hits = []
  walk(join(root, '.next/server'), hits)
  const found = hits.find((path) => path.endsWith(`/${locale}.html`))
  return found ? readFileSync(found, 'utf8') : null
}

function cssFiles() {
  const hits = []
  walk(join(root, '.next/static'), hits)
  return hits.filter((path) => path.endsWith('.css'))
}

async function renderHome(locale) {
  const port = 4177
  const child = spawn(process.execPath, [join(root, 'node_modules/next/dist/bin/next'), 'start', '-p', String(port)], {
    cwd: root,
    stdio: 'ignore',
  })
  try {
    for (let attempt = 0; attempt < 40; attempt++) {
      try {
        const response = await fetch(`http://127.0.0.1:${port}/${locale}?__lcp_raw=1`, {
          headers: { accept: 'text/html' },
        })
        if (response.ok) return await response.text()
      } catch {
        // The server is still starting.
      }
      await new Promise((resolve) => setTimeout(resolve, 250))
    }
    return null
  } finally {
    child.kill('SIGTERM')
  }
}

async function homeHtml(locale) {
  const fromDisk = findHtml(locale)
  if (fromDisk) return fromDisk
  console.warn(`home-critical-css: no ${locale}.html on disk, rendering /${locale}`)
  return renderHome(locale)
}

function writeFallback(css, reason) {
  console.warn(`home-critical-css: ${reason}. Writing the full stylesheet so the homepage stays styled.`)
  const fallback = css.replace(/url\((['"]?)\.\.\/media\//g, 'url($1/_next/static/media/')
  writeFileSync(join(root, 'public/home-critical.css'), fallback)
  writeFileSync(join(root, 'public/home-viewport.css'), fallback)
  process.exit(0)
}

function skip(reason) {
  console.warn(`home-critical-css: ${reason}. The homepage keeps its original stylesheets only if these files are absent.`)
  process.exit(0)
}

const classes = new Set()
const viewportClasses = new Set()
const hrefs = new Set()
for (const locale of ['es', 'en']) {
  const html = await homeHtml(locale)
  if (!html || !html.includes('<html')) {
    const files = cssFiles()
    if (files.length === 0) skip(`could not read the /${locale} HTML`)
    writeFallback(files.map((path) => readFileSync(path, 'utf8')).join(''), `could not read the /${locale} HTML`)
  }
  for (const name of classesIn(html)) classes.add(name)
  const heroEnd = html.indexOf('stack-marquee')
  const viewportHtml = heroEnd > 0 ? html.slice(0, heroEnd) : html
  for (const name of classesIn(viewportHtml)) viewportClasses.add(name)
  for (const match of html.matchAll(/href="(\/_next\/static\/[^"]+\.css)"/g)) hrefs.add(match[1])
}

let css = ''
if (hrefs.size > 0) {
  for (const href of hrefs) {
    const path = join(root, '.next', href.replace('/_next/', ''))
    if (!existsSync(path)) {
      const files = cssFiles()
      if (files.length === 0) skip(`missing stylesheet ${href}`)
      writeFallback(files.map((file) => readFileSync(file, 'utf8')).join(''), `missing stylesheet ${href}`)
    }
    css += readFileSync(path, 'utf8')
  }
} else {
  const files = cssFiles()
  if (files.length === 0) skip('no stylesheets in the build output')
  for (const path of files) css += readFileSync(path, 'utf8')
}

const extracted = keep(css, classes).replace(/url\((['"]?)\.\.\/media\//g, 'url($1/_next/static/media/')
const withoutFaces = extracted.replace(/@font-face\{[^}]+\}/g, '')
const usedFamilies = new Set(
  [...withoutFaces.matchAll(/font-family:([^;}{]+)/g)].flatMap((match) =>
    match[1].split(',').map((part) => part.trim().replace(/^['"]|['"]$/g, ''))
  )
)
const critical = extracted.replace(/@font-face\{[^}]+\}/g, (face) => {
  const family = face.match(/font-family:([^;}{]+)/)?.[1]?.trim().replace(/^['"]|['"]$/g, '')
  return family && usedFamilies.has(family) ? face : ''
})
writeFileSync(join(root, 'public/home-critical.css'), critical)
const viewport = keep(css, viewportClasses)
  .replace(/url\((['"]?)\.\.\/media\//g, 'url($1/_next/static/media/')
  .replace(/@font-face\{[^}]+\}/g, (face) => {
    const family = face.match(/font-family:([^;}{]+)/)?.[1]?.trim().replace(/^['"]|['"]$/g, '')
    return family && usedFamilies.has(family) ? face : ''
  })
writeFileSync(
  join(root, 'public/home-viewport.css'),
  viewport.replaceAll('font-display:swap', 'font-display:optional')
)
console.log(
  `home-critical.css ${critical.length} bytes, home-viewport.css ${viewport.length} bytes from ${hrefs.size || cssFiles().length} sheets`
)
