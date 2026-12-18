import { buildDocument } from '../llms.txt/route'

/**
 * /llms-full.txt
 *
 * The same facts as /llms.txt, with the approved figures of the anonymized
 * implementation spelled out. It must not add a claim the short file denies.
 */

export const dynamic = 'force-static'

export function GET() {
  return new Response(buildDocument(true), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
