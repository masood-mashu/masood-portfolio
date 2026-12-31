# V2 release · 1 January 2027

Changes since [0b8cdf6](https://github.com/masood-mashu/masood-portfolio/commit/0b8cdf638a1d9355f3aae8abcb6159492050f693) on `portfolio-v2`.

## Visitor experience

- Kept the original hero, portrait, plane, scrolling narrative, point clouds, engineering principles, four toolkit colours, wave layers, footer and themes. Replaced the six extracted cloud images and the imported design token sheet. Adjusted text and sky contrast and rebuilt the social preview.
- Updated the biography with project examples and added “Beyond the code.” with two confirmed selections. Updated contact wording and the public V2 résumé link and evidence.
- Expanded the deck to OMIMIND, VGAM-Net, A11yFix, Incident Commander, Project Rainfall and RazP. Featured the first three. Added two original diagrams, explanatory examples, result context and conditional links. Documented why the academic entry stays limited.
- Added six shareable case URLs, page-specific canonical and social metadata, structured data, an automatically generated sitemap, no-script content and true 404s. Preserved dialog interactions, browser history, standard links and focus restoration.
- Fixed narrow-screen clipping in the principles row and extended the viewport tests. Follow-up review gave the engineering principles an accessible group role, strengthened the docked logo and keyboard focus on pale surfaces, and removed the opaque opening cover so the sky appears as the signature draws.

## Implementation

- Moved route interpolation into pure functions, scoped scene lookups to the shell and validated hooks. Delayed initial measurements, added cleanup, live reduced-motion handling and a static layout for missing hooks.
- Added adaptive canvas backing resolution, sample counts and resizing. Stopped offscreen drawing and paused decorative animations offscreen. Added keyboard and tap rotation instructions and canvas fallback text.
- Split biography and sculpture styles from the main stylesheet. Simplified theme updates and removed unused assets. Reserved cloud dimensions. Loaded case illustrations and examples on demand.
- Replaced positional project logic with stable IDs, computed counts, conditional actions, validated project and study records and a bounded visible deck. Added unavailable-content and application fallback states.

## Delivery

- Pinned Node 24, removed an unused development utility and its vulnerable dependency path, updated the lockfile and added third-party notices.
- Added Vercel response headers, static clean URLs, immutable hashed asset caching and a branch-specific automatic deployment guard. Kept V2 releases on the separate `mohdmasood` project.
- Expanded native tests and added Playwright journeys, axe checks, layout assertions, static response tests and six screenshot references. Added read-only, branch-scoped GitHub Actions checks with failure artifacts.
- Rewrote the development, design, deployment, evidence and rights documentation. See [README](README.md) for reproduction and rollback instructions.
