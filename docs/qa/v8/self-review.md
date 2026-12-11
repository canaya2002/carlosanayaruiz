# v8 self-review

Reviewed against the ClickUp reference (white field, heavy type, a real product window, one accent) and the shots in this folder. Viewport shots, not only full-page.

## Found and fixed

1. **GSAP on a phone-sized trace.** The first Lighthouse pass loaded GSAP, ScrollTrigger and Lenis during the mobile run. Home performance fell to 69 (TBT 2,700 ms). The chunk now loads only at 1100px and up, and only when motion is allowed. Mobile keeps the CSS reveals, the drifting ink glow, the bar growth and the toast. Second pass: home performance 96, accessibility 100, SEO 100 (TBT 230 ms). Servicios: performance 95, accessibility 100, SEO 100 (TBT 250 ms). Best-practices was 96 on the pass that included that category.

2. **The approval toast covered the sidebar label.** It sat on the top-left of the product window and clipped “DEMO”. It now hangs on the top-right edge of the window.

3. **Clicking a showcase row was overwritten.** The scroll observer and the scrub both set the active window back to whatever was in view. A real click locks the choice until the page actually scrolls.

4. **Inner pages ended without the home’s dark band.** Every page except the home now closes with a full-width ink band, a live flow window labeled Proyecto demo, and the 15-minute button. The home already has its own band, so it does not get a second one.

5. **Map pins were indigo and orange.** They use the same violet as the rest of the site. Demo pins are the darker violet, not a second brand color.

6. **The contact form was a bare stack of lines.** It sits in a white card with the same radius and shadow as the home cards.

7. **Blog rows were flat.** An entry is a card. Where a cover exists it sits beside the title. The index still leads with the headline because the published list starts below it.

8. **The 404 was only type.** It now includes a dashboard window under the heading.

## Still true after the pass

- Desktop (1100px and up) gets Lenis, the scrubbed showcase, heading splits, counters, the timeline draw, marquee speed tied to scroll, card tilt and magnetic buttons. Those start after idle so they are not the LCP.
- `prefers-reduced-motion` never loads the chunk. The CSS loops stop.
- Service, contact, blog and project heroes are still type-led. The product window is the band directly under the hero, or the closing band, not a second composition inside the headline. Pulling a unique window into every hero would have duplicated the band that is already on the page.
- No new client names and no new measured percentages. Demo windows stay labeled Proyecto demo. The SEO +51% line is unchanged.
