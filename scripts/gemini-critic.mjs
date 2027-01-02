#!/usr/bin/env node
/**
 * Crítica visual con Gemini. Sin GEMINI_API_KEY el trabajo falla: no se omite.
 * P0 o P1 en cualquier captura tumba la compuerta.
 */
import { readdirSync, readFileSync } from 'node:fs'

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

let failed = 0
for (const name of shots) {
  const bytes = readFileSync(`${dir}/${name}`).toString('base64')
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`,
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
      }),
    }
  )
  if (!response.ok) {
    console.error(`Gemini ${response.status} en ${name}`)
    process.exit(1)
  }
  const payload = await response.json()
  const text = payload.candidates?.[0]?.content?.parts?.[0]?.text || ''
  const json = text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)
  let parsed
  try {
    parsed = JSON.parse(json)
  } catch {
    console.error(`Gemini no devolvió JSON en ${name}: ${text.slice(0, 240)}`)
    process.exit(1)
  }
  const p0 = parsed.p0 || []
  const p1 = parsed.p1 || []
  if (p0.length || p1.length) {
    console.error(`${name}: P0 ${p0.length} P1 ${p1.length}`)
    failed++
  } else {
    console.log(`${name}: 0 P0/P1`)
  }
}

if (failed) process.exit(1)
