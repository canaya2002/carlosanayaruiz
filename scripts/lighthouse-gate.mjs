#!/usr/bin/env node
/**
 * Lighthouse móvil (throttling simulado por omisión) y escritorio.
 * 3 corridas, se afirma la mediana.
 * Móvil: LCP ≤ 2500, CLS ≤ 0.05, TBT ≤ 200, a11y ≥ 0.98, SEO ≥ 0.98, perf ≥ 0.90
 * Escritorio: LCP ≤ 1800, CLS ≤ 0.04, a11y ≥ 0.98, SEO ≥ 0.98
 */
import { spawnSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const base = process.env.GATE_ORIGIN || 'http://127.0.0.1:3199'
const routes = JSON.parse(readFileSync('gate-routes.json', 'utf8'))
const runs = Number(process.env.LH_RUNS || 3)
mkdirSync('lighthouse-reports', { recursive: true })

function median(values) {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)]
}

function runOne(url, form, index) {
  const slug = url.replaceAll(/[^a-zA-Z0-9._-]+/g, '_')
  const out = `lighthouse-reports/${form}-${index}-${slug}`
  const args = [
    '--yes',
    'lighthouse@12.6.1',
    url,
    '--quiet',
    '--chrome-flags=--headless --no-sandbox --disable-gpu',
    '--output=json',
    '--output=html',
    `--output-path=${out}`,
    '--only-categories=performance,accessibility,seo',
  ]
  if (form === 'desktop') args.push('--preset=desktop')
  if (process.env.VERCEL_AUTOMATION_BYPASS_SECRET) {
    args.push(
      '--extra-headers',
      JSON.stringify({
        'x-vercel-protection-bypass': process.env.VERCEL_AUTOMATION_BYPASS_SECRET,
        'x-vercel-set-bypass-cookie': 'true',
      })
    )
  }
  const jsonPath = `${out}.report.json`
  let result
  let report = null
  /* NO_NAVSTART es un fallo de la traza, no una nota. Un solo reintento
     ya se agotó dos veces seguidas en el preview; el tercero sigue
     exigiendo un reporte sin runtimeError. */
  for (let attempt = 1; attempt <= 3; attempt++) {
    result = spawnSync('npx', args, { stdio: 'inherit' })
    report = result.status === 0 ? JSON.parse(readFileSync(jsonPath, 'utf8')) : null
    if (result.status === 0 && report && !report.runtimeError) break
    if (attempt < 3) console.error(`lighthouse retry ${attempt} ${form} ${url}`)
  }
  if (result.status !== 0 || !report) throw new Error(`lighthouse failed ${form} ${url}`)
  if (report.runtimeError) throw new Error(`lighthouse runtime ${form} ${url}: ${report.runtimeError.code}`)
  return {
    lcp: report.audits['largest-contentful-paint'].numericValue,
    cls: report.audits['cumulative-layout-shift'].numericValue,
    tbt: report.audits['total-blocking-time'].numericValue,
    perf: report.categories.performance.score,
    a11y: report.categories.accessibility.score,
    seo: report.categories.seo.score,
    crawlable: report.audits['is-crawlable']?.score ?? 1,
    seoAudits: Object.values(report.categories.seo.auditRefs || {}).map((ref) => ({
      id: ref.id,
      weight: ref.weight,
      score: report.audits[ref.id]?.score ?? 0,
    })),
  }
}

function previewSeo(sample) {
  const preview = Boolean(process.env.GATE_ORIGIN) && !/127\.0\.0\.1|localhost/.test(base)
  if (!preview || sample.crawlable === 1) return sample.seo
  const scored = sample.seoAudits.filter((audit) => audit.id !== 'is-crawlable' && audit.weight > 0)
  const weight = scored.reduce((sum, audit) => sum + audit.weight, 0)
  if (!weight) return sample.seo
  return scored.reduce((sum, audit) => sum + audit.score * audit.weight, 0) / weight
}

const summary = []
let failed = 0
for (const route of routes) {
  for (const form of ['mobile', 'desktop']) {
    const samples = []
    for (let i = 0; i < runs; i++) samples.push(runOne(base + route, form, i))
    const row = {
      route,
      form,
      lcp: Math.round(median(samples.map((s) => s.lcp))),
      cls: Number(median(samples.map((s) => s.cls)).toFixed(4)),
      tbt: Math.round(median(samples.map((s) => s.tbt))),
      perf: median(samples.map((s) => s.perf)),
      a11y: median(samples.map((s) => s.a11y)),
      seo: median(samples.map((s) => previewSeo(s))),
    }
    const problems = []
    if (form === 'mobile') {
      if (row.lcp > 2500) problems.push(`LCP ${row.lcp}`)
      if (row.cls > 0.05) problems.push(`CLS ${row.cls}`)
      if (row.tbt > 200) problems.push(`TBT ${row.tbt}`)
      if (row.perf < 0.9) problems.push(`perf ${row.perf}`)
    } else {
      if (row.lcp > 1800) problems.push(`LCP ${row.lcp}`)
      if (row.cls > 0.04) problems.push(`CLS ${row.cls}`)
    }
    if (row.a11y < 0.98) problems.push(`a11y ${row.a11y}`)
    if (row.seo < 0.98) problems.push(`seo ${row.seo}`)
    row.ok = problems.length === 0
    if (!row.ok) failed++
    summary.push(row)
    console.log(`${row.ok ? 'OK' : 'FAIL'} ${form} ${route} LCP ${row.lcp} CLS ${row.cls} TBT ${row.tbt} perf ${row.perf} a11y ${row.a11y} seo ${row.seo}${problems.length ? ' · ' + problems.join(', ') : ''}`)
  }
}
writeFileSync('lighthouse-reports/summary.json', JSON.stringify(summary, null, 2))
if (failed) process.exit(1)
