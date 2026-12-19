# Mohammed Masood · portfolio design

## Direction

The first screen gives a recruiter the name, area of work, internship availability, projects, résumé and contact links. Reviewers who want to inspect the engineering can open any of four short case studies. Each one shows a decision, a small example and the source.

I considered an expanded editorial field guide, a developer terminal and a gallery of interactive geometry. The field guide kept the old hierarchy but gave abstract process diagrams too much space. The terminal made basic browsing depend on a programming metaphor. The gallery leaves ordinary links and native scrolling in charge of navigation and gives the opening screen one live coding example.

## System

- Warm white on near-black with cobalt actions. Light mode uses dark ink on a cool gray surface. A green marker accompanies a written availability label.
- DM Sans handles primary text and large tightly spaced names. IBM Plex Mono handles the clock and captions. Files and open font licenses are in public/fonts.
- A wide two-column introduction collapses at 740px. On small screens the name, links and primary action come before the visualization.
- A small custom Canvas renderer samples a closed curve, computes a local frame and projects circles along it into a density buffer. Drag, the arrow keys or the shape controls change the view. Motion stops when the canvas is off screen. Reduced motion starts paused.
- Original SVGs express the four problems through a waveform, a connected terrain, an access symbol and a stack of policy checks. The examples are illustrative and make no network calls.
- OMIMIND includes an interactive architecture walkthrough. Each project shows its full technology list and direct links. The old #toolkit bookmark reaches the project stacks. The native dialog keeps the project in context. Escape and the close button dismiss it. The page keeps the existing public PDF and contact routes.

## Editing

Project links, stack, evidence and OMIMIND architecture live in src/data/projects.js. Project narratives and sample choices live in src/data/studies.js. Keep the number keys in sync. Check both themes, narrow viewports, keyboard focus and a production build before changing the public site.
