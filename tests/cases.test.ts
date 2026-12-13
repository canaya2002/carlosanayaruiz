import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { CASE_GROUPS, CASE_PROJECTS } from '../data/case-register.ts'

const casesSource = readFileSync(new URL('../data/cases.ts', import.meta.url), 'utf8')

const BANNED = [/solis/i, /usd\s*\$?\s*10[,.]000/i, /10 empresas/i, /15 encargos/i]

describe('case register', () => {
  it('has 40 projects and the owner-confirmed company count', () => {
    assert.equal(CASE_PROJECTS.length, 40)
    assert.match(casesSource, /export const COMPANY_COUNT = 25/)
    assert.equal([...casesSource.matchAll(/\n\s+id: '/g)].length, 10)
  })

  it('gives every project a full sheet and an estimated outcome', () => {
    for (const project of CASE_PROJECTS) {
      assert.ok(project.problem.es.length > 40)
      assert.ok(project.problem.en.length > 40)
      assert.ok(project.built.es.length > 40)
      assert.ok(project.deliverables.es.length >= 3)
      assert.ok(project.deliverables.en.length >= 3)
      assert.ok(project.stack.length >= 2)
      assert.match(project.outcome.es, /^Estimado: /)
      assert.match(project.outcome.en, /^Estimated: /)
      assert.match(project.role.es, /externo/i)
      assert.ok(project.duration.es.includes(String(project.year)))
      const blob = JSON.stringify(project)
      for (const pattern of BANNED) assert.doesNotMatch(blob, pattern)
    }
  })

  it('keeps sector slugs unique in each language', () => {
    const es = CASE_GROUPS.map((group) => group.slug.es)
    const en = CASE_GROUPS.map((group) => group.slug.en)
    assert.equal(new Set(es).size, es.length)
    assert.equal(new Set(en).size, en.length)
    assert.deepEqual(
      CASE_GROUPS.map((group) => group.projects.length),
      [9, 9, 8, 6, 5, 3]
    )
  })
})
