# v6 functional audit

Checked on the production build of this branch (`next start`), then the same routes go out with the production deploy.

## What was crawled

- Sitemap: **111 URLs**, both languages. Chromium opened every one. **0 responses at 400 or above.** `/es/agenda` is a redirect to the calendar and is not in that failure set.
- Chromium and Firefox at 360, 390, 768, 1024 and 1440 on home, services, projects, a demo page, about, blog and contact. Document scroll width matched the viewport.
- WebKit in this environment rewrites `http://127.0.0.1` to `https://`, so stylesheets fail the TLS handshake and the page renders unstyled. That overflow is the missing CSS, not the layout. WebKit is rechecked on the HTTPS production deploy.

## Navigation

| Check | Result |
|---|---|
| Servicios opens on hover and closes on Escape | Pass |
| Mobile sheet opens, sets `overflow: hidden` on the document, closes on Escape | Pass. The lock was missing and is now in the header. |
| Language switch on `/es` lands on `/en`, and on `/es/proyectos` lands on `/en/projects` | Pass |
| Demo filter shows 12 concept cards | Pass |
| Client filter links into `#encargos` | Pass |

## Bugs fixed in this round

1. Blog hero on a phone painted a dark block over the title. The motif is now three short rules in the corner.
2. Home hero on a phone was almost white. The violet field now sits behind the headline, and the ink still clears WCAG AA on that field.
3. The presence map was a world outline with every pin on Mexico City. It is now a USA + Mexico frame. Solid pins are cities from the engagement log. Amber pins are the demos. Bogotá, Buenos Aires and Santiago are named as outside the frame instead of being dropped silently.
4. The mobile menu did not lock page scroll, so the sticky agenda bar competed with the last rows. Opening the sheet now locks the document and releasing it restores the previous overflow.
5. Open Graph generation crashed the build when a demo locale was missing. `getDemos` falls back to Spanish.

## Not counted as product bugs

- Local `next dev` in this environment never hydrates (the HMR socket fails). The production build hydrates: 1,124 React nodes, and the menu click works. The audit above is on that build.
- `/_vercel/insights/script.js` and the speed-insights script 404 on a local `next start`. They are injected by the Vercel platform.
- Fast crawls abort in-flight images. A settled load of the home page does not.

## Demo portfolio

Twelve concept projects, each with its own page in Spanish and English, labeled **Proyecto demo / Concepto** / **Demo / Concept** on the card, the page and `creativeWorkStatus`. No client name, no measured result. The gallery filters by Todos / Clientes / Demos and by Mexico / United States.
