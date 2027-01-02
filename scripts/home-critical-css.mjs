import { readFileSync, writeFileSync } from 'node:fs'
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
      const selectors = [...head.matchAll(/\.([A-Za-z_][\w-]*)/g)].map((match) => match[1])
      if (selectors.length === 0 || selectors.some((name) => classes.has(name))) out.push(block)
    }
  }
  return out.join('')
}

const classes = new Set()
const viewportClasses = new Set()
const hrefs = new Set()
for (const locale of ['es', 'en']) {
  const html = readFileSync(join(root, '.next/server/app', `${locale}.html`), 'utf8')
  for (const name of classesIn(html)) classes.add(name)
  const heroEnd = html.indexOf('stack-marquee')
  const viewportHtml = heroEnd > 0 ? html.slice(0, heroEnd) : html
  for (const name of classesIn(viewportHtml)) viewportClasses.add(name)
  for (const match of html.matchAll(/href="(\/_next\/static\/[^"]+\.css)"/g)) hrefs.add(match[1])
}

let css = ''
for (const href of hrefs) {
  css += readFileSync(join(root, '.next', href.replace('/_next/', '')), 'utf8')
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
console.log(`home-critical.css ${critical.length} bytes, home-viewport.css ${viewport.length} bytes from ${hrefs.size} sheets`)
