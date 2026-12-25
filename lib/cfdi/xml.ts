import type { XmlNode } from './types'

const ENTITY: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
}

function decodeEntities(value: string): string {
  return value.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z]+);/g, (raw, body: string) => {
    if (body[0] === '#') {
      const hex = body[1] === 'x' || body[1] === 'X'
      const code = Number.parseInt(body.slice(hex ? 2 : 1), hex ? 16 : 10)
      if (!Number.isFinite(code)) return raw
      try {
        return String.fromCodePoint(code)
      } catch {
        return raw
      }
    }
    return ENTITY[body] ?? raw
  })
}

function localName(name: string): string {
  const i = name.indexOf(':')
  return i === -1 ? name : name.slice(i + 1)
}

function skipMisc(src: string, i: number): number {
  const n = src.length
  while (i < n) {
    if (src.startsWith('<!--', i)) {
      const end = src.indexOf('-->', i + 4)
      if (end === -1) throw new Error('comentario XML sin cerrar')
      i = end + 3
      continue
    }
    if (src.startsWith('<?', i)) {
      const end = src.indexOf('?>', i + 2)
      if (end === -1) throw new Error('instrucción XML sin cerrar')
      i = end + 2
      continue
    }
    if (src.startsWith('<!', i)) {
      const end = src.indexOf('>', i + 2)
      if (end === -1) throw new Error('declaración XML sin cerrar')
      i = end + 1
      continue
    }
    if (/\s/.test(src[i]!)) {
      i += 1
      continue
    }
    break
  }
  return i
}

function parseAttrs(src: string, i: number): { attrs: Record<string, string>; next: number; selfClose: boolean } {
  const attrs: Record<string, string> = {}
  const n = src.length
  while (i < n) {
    while (i < n && /\s/.test(src[i]!)) i += 1
    if (src.startsWith('/>', i)) return { attrs, next: i + 2, selfClose: true }
    if (src[i] === '>') return { attrs, next: i + 1, selfClose: false }
    const nameStart = i
    while (i < n && !/[\s=/>]/.test(src[i]!)) i += 1
    const name = src.slice(nameStart, i)
    if (!name) throw new Error('atributo XML inválido')
    while (i < n && /\s/.test(src[i]!)) i += 1
    if (src[i] !== '=') throw new Error(`atributo ${name} sin valor`)
    i += 1
    while (i < n && /\s/.test(src[i]!)) i += 1
    const quote = src[i]
    if (quote !== '"' && quote !== "'") throw new Error(`atributo ${name} sin comillas`)
    i += 1
    const valueStart = i
    const end = src.indexOf(quote, i)
    if (end === -1) throw new Error(`atributo ${name} sin cierre`)
    attrs[name] = decodeEntities(src.slice(valueStart, end))
    i = end + 1
  }
  throw new Error('etiqueta XML sin cerrar')
}

function parseElement(src: string, i: number): { node: XmlNode; next: number } {
  if (src[i] !== '<') throw new Error('se esperaba una etiqueta')
  i += 1
  const nameStart = i
  while (i < src.length && !/[\s/>]/.test(src[i]!)) i += 1
  const name = src.slice(nameStart, i)
  if (!name || name.startsWith('/')) throw new Error('nombre de etiqueta inválido')
  const { attrs, next, selfClose } = parseAttrs(src, i)
  const node: XmlNode = {
    name,
    local: localName(name),
    attrs,
    children: [],
    text: '',
  }
  if (selfClose) return { node, next }

  i = next
  let text = ''
  while (i < src.length) {
    if (src.startsWith('<![CDATA[', i)) {
      const end = src.indexOf(']]>', i + 9)
      if (end === -1) throw new Error('CDATA sin cerrar')
      text += src.slice(i + 9, end)
      i = end + 3
      continue
    }
    if (src.startsWith('<!--', i) || src.startsWith('<?', i)) {
      i = skipMisc(src, i)
      continue
    }
    if (src.startsWith('</', i)) {
      const closeEnd = src.indexOf('>', i + 2)
      if (closeEnd === -1) throw new Error('cierre de etiqueta incompleto')
      const closeName = src.slice(i + 2, closeEnd).trim()
      if (closeName !== name) {
        throw new Error(`cierre </${closeName}> no coincide con <${name}>`)
      }
      node.text = decodeEntities(text).trim()
      return { node, next: closeEnd + 1 }
    }
    if (src[i] === '<') {
      const child = parseElement(src, i)
      node.children.push(child.node)
      i = child.next
      continue
    }
    text += src[i]
    i += 1
  }
  throw new Error(`etiqueta <${name}> sin cerrar`)
}

/** Compact well-formedness parser used when DOMParser is not available (Node tests). */
export function parseXmlFallback(source: string): XmlNode {
  const src = source.replace(/^\uFEFF/, '')
  let i = skipMisc(src, 0)
  if (src[i] !== '<') throw new Error('el archivo no es XML')
  const { node, next } = parseElement(src, i)
  i = skipMisc(src, next)
  if (i < src.length) throw new Error('hay contenido después del elemento raíz')
  return node
}

function fromDom(el: Element): XmlNode {
  const attrs: Record<string, string> = {}
  for (const attr of Array.from(el.attributes)) {
    attrs[attr.name] = attr.value
  }
  const children: XmlNode[] = []
  let text = ''
  for (const child of Array.from(el.childNodes)) {
    if (child.nodeType === 1) children.push(fromDom(child as Element))
    else if (child.nodeType === 3 || child.nodeType === 4) text += child.nodeValue ?? ''
  }
  return {
    name: el.nodeName,
    local: el.localName || localName(el.nodeName),
    attrs,
    children,
    text: text.trim(),
  }
}

/**
 * Parse XML with the browser's DOMParser when it exists, and with the
 * compact fallback in Node so the same extractor can be unit-tested.
 */
export function parseXml(source: string): XmlNode {
  if (typeof DOMParser !== 'undefined') {
    const doc = new DOMParser().parseFromString(source, 'application/xml')
    const err = doc.getElementsByTagName('parsererror')[0]
    if (err) throw new Error(err.textContent?.trim() || 'XML mal formado')
    const root = doc.documentElement
    if (!root) throw new Error('el archivo no tiene elemento raíz')
    return fromDom(root)
  }
  return parseXmlFallback(source)
}

export function attr(node: XmlNode, ...names: string[]): string {
  for (const name of names) {
    if (node.attrs[name] != null && node.attrs[name] !== '') return node.attrs[name]!
    const found = Object.entries(node.attrs).find(
      ([key]) => localName(key).toLowerCase() === name.toLowerCase()
    )
    if (found && found[1] !== '') return found[1]
  }
  return ''
}

export function childrenNamed(node: XmlNode, local: string): XmlNode[] {
  return node.children.filter((child) => child.local === local)
}

export function firstChild(node: XmlNode, local: string): XmlNode | undefined {
  return node.children.find((child) => child.local === local)
}

export function findDescendant(node: XmlNode, local: string): XmlNode | undefined {
  if (node.local === local) return node
  for (const child of node.children) {
    const hit = findDescendant(child, local)
    if (hit) return hit
  }
  return undefined
}

export function findAll(node: XmlNode, local: string, out: XmlNode[] = []): XmlNode[] {
  if (node.local === local) out.push(node)
  for (const child of node.children) findAll(child, local, out)
  return out
}
