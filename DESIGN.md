# Design direction

Mohammed's white M and coral dot sit in an open blue sky. A paper plane connects the portrait, work and engineering process. Cream paper separates these scenes. The four toolkit bands and the oversize Masood mark close the page. Keep the long sections long enough to traverse the pins. A full-page capture flattens sticky scenes and can misrepresent that space.

## Type and colour

Use Bricolage Grotesque for the weight change in the headline, Space Grotesk for reading, JetBrains Mono for narrow labels and Caveat for notes. Colours and spacing live in `src/tokens.css`. The light palette pairs #fff9f1 paper with #060606 ink and a sky beginning at #2e73b4. Dark mode uses #0b1733 paper and a lighter accent. Test text over the brightest clouds in motion and when paused. Keep 1320 px as the maximum content width and use fluid gutters. The bottom navigation applies at 760 px and below.

## Motion contract

- Keep the shell ref, section IDs and navigation hashes aligned. The scene hooks are `flight`, `portrait`, `paint` and `journey`. The first child of each scene acts as its pin. The route needs the header, logo, mascot, process stops, arc, plane, footer mark and contact details.
- The base layout is readable without motion. Only a valid contract at a suitable viewport height enables the sticky animation. Check the route after fonts load and again after resizing. Verify pause, resume and live system preference changes mid-scroll.
- Keep the canvas accessible by arrow keys, single taps and drag. Preserve the pause button and all three shapes. A hidden or offscreen field must not keep drawing.
- Inspect the portrait and process while scrolling in a browser before adjusting spacing. Compare desktop and mobile, light and dark, both with motion enabled and reduced.

## Content and controls

Keep the three steps Understand, Build and Verify. Use examples from the projects to explain the principles. Keep the invitations to discuss work and the résumé easy to reach. The first three projects are featured. Project selection supports named buttons, arrows and horizontal dragging. Every case has a stable URL and a native dialog. Keep focus visible and return it to the project link on close. Use the [source notes](PROVENANCE.md) when editing claims.
