# v9.2 — pre-rendered glass

v9.1 was clean and flat. The owner asked for more 3D, and the story word ran under the Portal card.

The three plates from `design/3d-renders/` are served through `next/image` (AVIF/WebP). The off-white plates use `mix-blend-mode: multiply` and a radial mask so the paper disappears into `#f6f5f2`. The ink plate is the full-bleed background, with a left scrim for the headline and a beam that travels on `transform`.

- Home hero: the glass stack is the right-column object (~600px). The portal window sits in front of it, angled, and the portrait sits on the glass without covering the rows. Desktop moves each layer a few pixels with the pointer. Phones only float.
- Ink bands, including the close of every inner page, use the torus plate.
- «Cómo funciona» and the automation hero use the flow plate, with dashes running along the links.
- The story is two columns. One word, one window (~512px), and the word’s box ends before the window starts.
- Sobre mí and Recursos use the same glass stack.

Lighthouse mobile, alone: `/es` performance 96, accessibility 100, SEO 100. `/es/servicios` 100 / 100 / 100. Frames in `docs/qa/v9.2/frames/`.
