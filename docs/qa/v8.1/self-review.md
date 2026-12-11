# v8.1 self-review

Viewport shots in this folder, taken after the fixes, at 1440 and 390. Background of every `.hero-in` measured `rgb(246, 245, 242)`. Overflow was 0 on every route checked.

## Fixed

1. **`/es/recursos` was an unstyled 404.** The nav said Recursos and the URL was `/libros`. The public path is now `/es/recursos` and `/en/resources`. `/es/libros` and `/en/books` redirect there. The catch-all 404 (the one that actually renders for an unknown URL) is off-white, ink type, a violet button, and a bar window. It no longer uses Georgia on a cream page.

2. **Mobile heroes were still painted per page.** Servicios used teal and cyan under 800px. Proyectos used amber and peach. Those backgrounds, and the matching `::before` / `::after` textures, are overridden for every vibe. The field is the same off-white on every breakpoint.

3. **The servicios dial was a near-black disc.** Its body was soot (`#100e0c`). It is now a light violet disc with violet marks, so it reads as part of the page instead of a leftover object. The ink-band glow is limited to the top-right of the band so it does not sit on the page as a separate circle.

4. **Inner heroes were a headline plus a monospace margin.** Servicios, the four service pages, proyectos, sobre mí, contacto, blog, and recursos now put a layered visual in that column: a stack of four windows, a gallery wall, certification chips, a week card, stacked covers, or a checklist. The uppercase stamps and margin rows in those heroes are not shown.

5. **Phones had no motion.** Under 1100px the showcase cycles the four windows every 4.2s, headings and cards rise on scroll with `animation-timeline: view()`, the timeline line draws, and the home counters tick with an IntersectionObserver. GSAP still stays off the phone. Mobile Lighthouse on `/es`: performance 99, accessibility 100, SEO 100.

6. **Blog cards were one narrow column.** From 960px the index is a two-column grid and each card’s cover is full width of the card.

## Still true

- A project detail page keeps its technical margin (stack and documents) instead of swapping it for another gallery. The gallery is on `/proyectos`.
- Blog covers are the files already generated for each article. They are not recolored.
- A click still locks the showcase so the mobile cycle does not override it until the page scrolls.
