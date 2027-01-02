#!/usr/bin/env node
/**
 * Crítica visual con Gemini. Sin GEMINI_API_KEY el trabajo falla: no se omite.
 * Cada invocación registra modelo, tokens y costo estimado.
 * P0 o P1 en cualquier captura tumba la compuerta.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const MODEL = 'gemini-2.5-flash'
const INPUT_USD_PER_M = 0.3
const OUTPUT_USD_PER_M = 2.5

const key = process.env.GEMINI_API_KEY
if (!key) {
  console.error('GEMINI_API_KEY ausente: la crítica visual no puede omitirse.')
  process.exit(1)
}

const dir = 'test-results/visual'
const shots = readdirSync(dir).filter((name) => name.endsWith('.png'))
if (shots.length === 0) {
  console.error('No hay capturas en test-results/visual.')
  process.exit(1)
}

mkdirSync('gemini-verdicts', { recursive: true })
const ledger = []
let failed = 0

for (const name of shots) {
  const bytes = readFileSync(`${dir}/${name}`).toString('base64')
  let parsed
  let text = ''
  for (let attempt = 1; attempt <= 3; attempt++) {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${key}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: 'Review this website screenshot. Reply with JSON only: {"p0":[],"p1":[]}. P0 is a broken page, unreadable text, or a missing primary action. P1 is a clear layout or contrast defect. Empty arrays if none.',
                },
                { inline_data: { mime_type: 'image/png', data: bytes } },
              ],
            },
          ],
          generationConfig: { responseMimeType: 'application/json', temperature: 0 },
        }),
      }
    )
    if (!response.ok) {
      const retryable = response.status === 429 || response.status >= 500
      if (retryable && attempt < 3) {
        console.error(`Gemini ${response.status} en ${name}, reintento ${attempt}`)
        await new Promise((resolve) => setTimeout(resolve, 1500 * attempt))
        continue
      }
      console.error(`Gemini ${response.status} en ${name}`)
      process.exit(1)
    }
    const payload = await response.json()
    const usage = payload.usageMetadata || {}
    const inputTokens = Number(usage.promptTokenCount || 0)
    const outputTokens = Number(usage.candidatesTokenCount || 0) + Number(usage.thoughtsTokenCount || 0)
    const estimatedUsd = (inputTokens * INPUT_USD_PER_M + outputTokens * OUTPUT_USD_PER_M) / 1_000_000
    ledger.push({
      at: new Date().toISOString(),
      shot: name,
      model: MODEL,
      inputTokens,
      outputTokens,
      estimatedUsd: Number(estimatedUsd.toFixed(6)),
      rate: { inputUsdPerMillion: INPUT_USD_PER_M, outputUsdPerMillion: OUTPUT_USD_PER_M },
    })

    text = payload.candidates?.[0]?.content?.parts?.[0]?.text || ''
    const start = text.indexOf('{')
    const end = text.lastIndexOf('}')
    try {
      if (start < 0 || end < start) throw new Error('sin objeto')
      parsed = JSON.parse(text.slice(start, end + 1))
      break
    } catch {
      if (attempt === 3) {
        console.error(`Gemini no devolvió JSON en ${name}: ${text.slice(0, 240)}`)
        process.exit(1)
      }
    }
  }
  const verdict = { shot: name, p0: parsed.p0 || [], p1: parsed.p1 || [] }
  writeFileSync(`gemini-verdicts/${name.replace(/\.png$/, '')}.json`, JSON.stringify(verdict, null, 2))
  if (verdict.p0.length || verdict.p1.length) {
    console.error(`${name}: P0 ${verdict.p0.length} P1 ${verdict.p1.length}`)
    failed++
  } else {
    console.log(`${name}: 0 P0/P1`)
  }
}

const total = ledger.reduce((sum, row) => sum + row.estimatedUsd, 0)
writeFileSync(
  'gemini-verdicts/cost-ledger.json',
  JSON.stringify({ model: MODEL, calls: ledger, estimatedUsd: Number(total.toFixed(6)) }, null, 2)
)

if (failed) process.exit(1)
