import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'

const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8')

const PUBLIC_SOURCES = [
  '../data/real-cases.ts',
  '../data/cro-solutions.ts',
  '../data/services.ts',
  '../data/experience.ts',
  '../data/companies.ts',
  '../data/team.ts',
  '../components/sections/cro-hub-strip.tsx',
  '../components/sections/case-live-demos.tsx',
  '../components/interactive/count.tsx',
  '../components/pages/count-up.tsx',
  '../components/home/hero-stats.tsx',
  '../app/llms.txt/route.ts',
]

describe('emergency invariants', () => {
  it('serves counters as static non-negative HTML', () => {
    const count = read('../components/interactive/count.tsx')
    const countUp = read('../components/pages/count-up.tsx')
    const hero = read('../components/home/hero-stats.tsx')
    assert.doesNotMatch(count, /setShown\(0\)/)
    assert.doesNotMatch(count, /useState/)
    assert.doesNotMatch(countUp, /textContent = `0/)
    assert.match(hero, /\{safe\}/)
    assert.doesNotMatch(hero, /r9-count/)
  })

  it('does not link IA Guard to the placeholder academy demo', () => {
    assert.doesNotMatch(read('../data/real-cases.ts'), /iaguardcademy\.com/)
  })

  it('purges the banned case figures from public data', () => {
    const banned = [
      /117 expedientes/,
      /117 files/,
      /117 active cases/,
      /500 docs/,
      /más de 500 documentos/,
      /500\+ court documents/,
      /\b51\s?%/,
      /\b44\s?%/,
      /más del 40\s?%/,
      /cerca del 40\s?%/,
      /about 40%/,
    ]
    for (const file of PUBLIC_SOURCES) {
      const source = read(file)
      for (const pattern of banned) {
        assert.doesNotMatch(source, pattern, `${file} still has ${pattern}`)
      }
    }
  })

  it('publishes the live paperback and keeps the Kindle link behind its store URL', () => {
    const books = read('../data/books.ts')
    assert.match(books, /Ya disponible/)
    assert.match(books, /https:\/\/www\.amazon\.com\/dp\/B0HYK3NG1K/)
    assert.match(books, /kindleAsin: 'B0HYJDSLHW'/)
    assert.match(books, /kindleMxUrl: ''/)
    assert.match(books, /storeUrls/)
    assert.doesNotMatch(books, /escrito con IA|written with AI/i)
  })
})
