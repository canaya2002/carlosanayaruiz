# v9 self-review

References are in `docs/qa/v9/refs/` (Apple MacBook Pro, iPhone, ClickUp, Linear, Stripe). Shots of this site are beside this file. `home-1440.mp4` is 19.7s and `home-390.mp4` is 15.7s.

## What changed

- The home headline is full width and larger (about 93–110px at 1440, tighter tracking, the last phrase in violet).
- A glass stack of panels is drawn with React Three Fiber. It loads in its own chunk after idle, and only at 1100px or wider, with no reduced-motion and at least four cores. Until then, and on a phone, the portal window stays. That window is the first paint.
- A sticky section scrolls the words Portales, Automatizaciones, Tableros, and SEO while three windows scale and rotate apart.
- A bento of six glass tiles sits on the home and on every other page.
- The service stacks in the inner heroes are in perspective (rotateX / rotateY).
- Ink bands keep the drifting violet glow. Cards keep an inner light edge. Blur is desktop-only so the phone trace does not pay for it.

## Measured

- Overflow 0 on the routes shot at 1440 and 390.
- Mobile Lighthouse `/es`: performance 98, accessibility 100, SEO 100 (TBT 140 ms), after the story was reduced to three light panes. An earlier pass that mounted three full dashboards in that section scored 76.
- `/es/servicios`: performance 100, accessibility 100, SEO 100. The demo label on the hero cards was too light (3.56:1). It is now `#2a215f` on white.

## Still true

- Phones do not play a separate WebGL video. They get the same perspective stacks and the scroll story in CSS. A captured WebGL loop was not small enough to put in the hero without risking the Lighthouse score.
- The 3D object is a stack of panels with a drawn dashboard texture, not a modeled laptop. It sits beside the portal instead of replacing it, because covering the portal made the hero a grey slab.
- One palette: ink, off-white, violet. No new client names or measured percentages.
