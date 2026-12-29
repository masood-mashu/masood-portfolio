# Portfolio design direction

## Sky, paper and sea

Mohammed’s M. monogram and coral dot lead the composition. The letter becomes a floating character over a blue sky. A paper plane connects the character to the three steps of his engineering process. Keep the field notes, Bengaluru coordinates and numbered engineering diagrams tied to Mohammed’s work.

The interactive point cloud sits beside the biography. Each project opens a keyboard-accessible case study with its original artwork and interactive examples.

The visual reference is the [Sitepeel analysis of andikadevs.space](https://sitepeel.dev/design-md/andikadevs.space/). Its measured tokens live in `src/tokens.css`. The six decorative cloud WebPs in `public/sky` came from the reference extraction. Verify permission or replace those files before public deployment. The monogram, portrait, project copy and contact information belong to this portfolio.

## Layout

- Keep the centred 1320px container, fluid 4vw gutters and 10vw section spacing. Paper uses #FFF9F1 and ink #060606. The main blue is #3F8FD6. Dark mode changes the base to #0B1733. The selected theme persists under portfolio-theme.
- Bricolage Grotesque at weights 800 and 300 sets the main hierarchy. Space Grotesk carries prose, JetBrains Mono labels and Caveat notes. Local fonts and licence notices are under public/fonts.
- The opening leads to the portrait, biography, principles and tool belt. To replace the temporary photo, update public/portrait.jpg and the portrait outline in src/components/Scenes.jsx. A transparent portrait can use an image without the clip path.
- Work pairs a draggable deck of system maps with real project details and source links. Keep OMIMIND’s interactive stages keyboard accessible. Preserve navigation by arrow keys, visible buttons and project name.
- The process route uses Understand, Build and Verify. The results cards use the OMIMIND stage count and the source-backed A11yFix and RazP test counts. Render all toolkit groups before the contact band and three wave layers.
- Keep the desktop navigation pill, bottom navigation at 760px and below, accessible focus indicators, large tap areas and native scrolling. Reduced motion and the pause control present the full narrative in ordinary document flow. Progress for sticky scenes is derived from scroll position once per animation frame.

## Content rules

- Treat project repositories as the primary source for implementation details and test counts.
- Describe Rainfall as a prototype and call out its synthetic FIR records.
- Describe A11yFix as a sequential repair environment, not a production accessibility scanner.
- Keep RazP’s model proposal separate from deterministic financial controls.
- Keep private account data, credentials, and environment variables out of portfolio copy and previews.
- Do not imply adoption, employment, production use, or performance beyond what the source documents establish.
- Use a live link only for a public project URL; pair it with a clearly named source link.

## Frontend implementation

React + Vite are retained. Project copy and technology lists live in `src/data/projects.js`. The theme uses CSS custom properties; project maps are authored as small DOM/CSS diagrams. No animation, form, or backend dependency is required for the primary visitor journey.
