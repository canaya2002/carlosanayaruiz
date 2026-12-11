# v9.1 — the window stays whole

Reviewed against v9 (`dpl_B8NdFCvD36kqLqTbwuzUxcWKoTWm`), which put a WebGL slab on top of the portal and clipped the scroll story.

## What changed

- The glass stack is gone. `three`, `@react-three/fiber` and `@react-three/drei` are uninstalled. The hero is two columns again: the offer on the left, the portal window on the right, with the portrait and the week card as secondary pieces that do not cover the rows.
- The scroll story shows one word at a time (`data-step`) and four different windows in a grid: a people list, a flow, two readings, and a bar chart. A progress bar tracks the scroll. Nothing is absolutely stacked, rotated into a clip, or pushed off the left edge.
- On a phone the story is normal flow: the four words, then four full-width windows.
- The bento is a real grid (one tall tile, one wide tile, the rest single) and each tile has its own drawing: bars, avatars, a week, a flow, a pin, the two credentials.
- Inner-page stacks no longer cover one window’s bars with the next window. On a phone they stack in a column so they stay inside 390px.

## Frames

`docs/qa/v9.1/frames/` — viewport shots, not full-page, Chromium, 1440×900 and 390×844. Home hero, each story step, the bento, and every inner route at the top and mid-scroll.

Checked: no horizontal overflow on `/es`, `/es/servicios`, `/es/proyectos`, `/es/blog`, `/es/contacto`, `/en` at 390. Story words do not print on top of each other. Window labels are complete.

Lighthouse mobile, run alone, simulated 4× CPU: `/es` performance 100, accessibility 100, SEO 100 (TBT 30 ms). `/es/servicios` performance 100, accessibility 100, SEO 100.
