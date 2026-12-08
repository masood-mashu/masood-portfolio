# Portfolio design direction

## Concept

**A field guide to working systems.** The site treats Mohammed’s portfolio as a compact editorial record of how an idea becomes a useful, inspectable tool. Warm paper, dark ink, a signal-rust accent, fine rules, coordinates, and numbered notes give the work a specific visual language without borrowing the look of an IDE or dashboard.

## Audience and hierarchy

Recruiters should find the person, focus, selected work, resume, and contact path in the first screen. Technical reviewers can follow the system maps, implementation notes, tools, and repository links. Each project gets its own visual treatment and a short account of the problem and engineering choices.

## Visual system

- **Surfaces:** paper `#eeece4`, raised paper `#e4e1d7`, diagram surface `#f7f5ee`.
- **Text:** ink `#1b211e`, supporting ink `#3e4842`, quiet labels `#646c65`.
- **Accent:** signal rust `#b84d32`, reserved for emphasis, active flow steps, and links.
- **Dark theme:** charcoal `#191d1a`, raised charcoal `#222823`, warm white type `#efeee7`, clay accent `#e28a67`.
- **Type:** Instrument Serif for editorial headlines; DM Sans for reading; IBM Plex Mono for coordinates, section labels, and system details. System fallbacks keep content available if hosted fonts fail.
- **Grid:** centered 1,264px desktop measure with 56px outer gutters, a 4px spacing base, thin separators, and asymmetrical text/diagram columns. Tablet gutters reduce to 36px and phone gutters to 20px.
- **Surfaces and corners:** square edges, hairline borders, paper shifts, and diagram rules. No stacked cards, glow, or gradient panels.

## Page structure

1. **Hero:** name, study context, focus, selected work and resume actions; a custom route map establishes “understand → build → verify” as the working principle.
2. **OMIMIND feature:** its own case-study area, source-backed architecture map, stack, demo and source. “Trace the flow” lets visitors inspect the capture, account-scope, retrieval, and grounding stages.
3. **Selected projects:** Rainfall, A11yFix, and RazP each get a different route diagram plus their concrete architecture and repository links. The diagrams are explicitly labelled as system maps; they are not screenshots.
4. **About:** degree, institution, city, and a short engineering point of view.
5. **Toolkit:** technologies grouped by work they support, without proficiency claims.
6. **Contact:** direct email, LinkedIn, GitHub, and the actual resume PDF.

## Interaction and motion

- The OMIMIND architecture selector is keyboard-operable buttons with a pressed state and a polite live description.
- Navigation is a native anchor list. On narrow screens a disclosure button opens it; Escape and link activation close it.
- The theme control switches between light paper and dark charcoal, remembers a choice when storage is available, and otherwise follows the system setting.
- Entrance motion is a brief one-time fade and lift on the hero. CSS transitions communicate hover, focus, and selected states. `prefers-reduced-motion` disables movement and smooth scrolling.
- No cursor replacement, scroll hijack, autoplay, remote animation runtime, or content hidden until JavaScript animation runs.

## Responsive and accessibility contract

Target widths: **320, 375, 430, 768, 1024, 1440, and 1920 CSS pixels**. The project diagrams become vertical on narrow screens; navigation becomes a disclosure; text and link labels may wrap. All interactive controls have visible keyboard focus and at least 40px height. Sections use semantic landmarks and ordered headings; SVG decorations are hidden from assistive technology when their information is repeated in text. Theme colors and all text must remain readable in both themes. Reduced motion is supported.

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
