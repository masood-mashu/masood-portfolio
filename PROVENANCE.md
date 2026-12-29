# Portfolio sources and review notes

## Content

Base revision c09bb35499185be380e9ec7e6dcb1e1a495657b2 in masood-mashu/masood-portfolio. The public résumé supplied education, internship and competition details. The existing contact links, demo targets and PDF are retained.

The implementation summaries refer to the project READMEs for [OMIMIND](https://github.com/masood-mashu/omimind-2.0), [Project Rainfall](https://github.com/masood-mashu/datathon-2026), [A11yFix](https://github.com/masood-mashu/a11yfix) and [RazP](https://github.com/masood-mashu/RazP). The test counts on project pages describe those projects' documented results. The examples use invented inputs for illustration and contain no user transcripts, police records or payment records. Availability includes internships and full-time roles.

## Design and assets

The MM monogram, point cloud, social card and four project illustrations are original code for this portfolio. No reference screenshots, templates or third-party artwork were copied. Existing dependencies include React, Vite and Lucide React. See the package lock for versions. Lucide icons are provided under the ISC license with inherited MIT terms for Feather icons.

DM Sans Latin variable from @fontsource-variable/dm-sans 5.3.1 and IBM Plex Mono Latin regular from @fontsource/ibm-plex-mono 5.3.2 are self-hosted under the SIL Open Font License. License texts accompany the files.

Design research included [Codrops](https://tympanus.net/codrops/) for the connection between a visual effect and its implementation, [Three.js](https://threejs.org/) for a separate examples path, [React Bits](https://reactbits.dev/) for interactive exploration, [Motion](https://motion.dev/) for its direct introduction and [Siteinspire](https://www.siteinspire.com/) for scannable project categories. The renderer needs no external 3D runtime.

## Review

The Chrome preview was inspected at phone, tablet and desktop widths. An early rendering exception was repaired. Subsequent checks prompted more title spacing, additional space above the mobile artwork and a shorter control row. The layout check found zero horizontal overflow at 320, 360, 390, 430, 768, 1024, 1440 and 1920 CSS pixels. An axe-core 4.14.1 scan at 390px with WCAG 2.0 and 2.1 A and AA tags returned 24 passing rules and zero violations on the main view. This is a limited automated check.

The mobile menu, switching themes, pausing and changing the sculpture, all four project examples and Escape dismissal were exercised in the preview. No Lighthouse score, physical-device test or third-party demo uptime is claimed.

## December 2026 site refresh

Sitepeel design research: the public generator measured the reference and produced an independent design-token report at https://sitepeel.dev/design-md/andikadevs.space/. A visual review established the reference's immersive editorial direction. This refresh interprets broad principles with an original indigo/cream visual system and the portfolio's existing self-authored point field; no reference assets or source code were transferred.
