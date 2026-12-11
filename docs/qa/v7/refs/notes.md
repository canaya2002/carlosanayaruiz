# v7 references

Captured with Playwright on 2026-12-11. Screenshots in this folder. Nothing below is copied: no logos, no photos, no sentences.

## ClickUp (`clickup.com`)

Desktop hero (`clickup-1440.jpg`):

- White page. Near-black type. No second brand color in the hero.
- Sticky white nav: wordmark, quiet text links, one black pill (Sign Up) and a ghost Login.
- Headline is one line, very large, tight tracking, heavy weight, left of center in a wide column.
- Subhead is one grey sentence, about half the headline size.
- Two buttons: solid black primary, light grey secondary. A one-line reassurance under them.
- The product is the hero. A kanban board is shot from a low angle, huge, fading into white at the top, with real-looking cards (not icons in circles).

Mid page (`clickup-1440-mid.jpg`):

- One idea per band. A short headline, then three equal columns.
- Each column is a title plus one statistic. No colored cards.
- Illustration sits above the columns, grey, with a few small floating chips.

Mobile (`clickup-390.jpg`):

- Same headline, stacked, still the largest thing on the screen.
- One full-width black button.
- Product becomes a simple 3-column grid of named tools, not a shrunk desktop screenshot.

## Malt (`malt.es` → `malt.com/es-es`)

The first load hit Cloudflare. The shots below are after the check passed.

Desktop hero (`malt-1440.jpg`):

- Full-bleed photograph of a person working. White type on the photo.
- Headline is three short lines, large, tight, left aligned.
- On the right, three floating white cards: a face, a role, a rating. They overlap the photo at different depths.
- Nav is white and quiet. One pill CTA on the right.
- A search field is a white rounded card sitting on the photo, not a colored banner.

Mid page (`malt-1440-mid.jpg`):

- Quote strip: three short quotes with a name and a role, hairline separators, no cards.
- Then a wide soft panel (barely tinted) with a product window on the left and a headline plus one button on the right.
- The next headline is full width and enormous, starting a new band.

Mobile (`malt-390.jpg`): the photo hero stacks. The headline stays large. The profile cards sit under the type instead of beside it.

## What this site borrows

- One neutral field: warm off-white `#F6F5F2`, ink `#0B0B14`, grey body. Pages do not change hue.
- One accent only: a violet-to-indigo gradient on the primary button, one highlighted phrase, and the live mark in the product UI.
- Display type: heavy, `clamp` up to about 5.25rem on desktop, tracking around −0.035em, line-height near 1.
- Hero: headline, one subhead, two actions, then a large product composite (portal, kanban, a notification) with soft shadows and a slight float. Carlos’s photo is large and rounded beside that composite, not a 40px avatar.
- Section rhythm: a marquee of sectors, three steps, measured outcomes, FAQ, then a deep-ink closing band.
- Motion is CSS only (transform and opacity, including scroll-driven floats). GSAP and Lenis stay out so the mobile Lighthouse score can stay at 90 or above. `prefers-reduced-motion` removes the loops.
