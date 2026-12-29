# Mohammed Masood — Portfolio

A single-page portfolio for my work in software engineering, applied AI, and data. Built with React 19 and Vite; deployed on Vercel.

- **Live site:** [mohammed-masood.vercel.app](https://mohammed-masood.vercel.app)
- **Resume:** [`public/Mohammed-Masood-Resume.pdf`](public/Mohammed-Masood-Resume.pdf)
- **Design direction:** [DESIGN.md](DESIGN.md)

## Selected work

- **OMIMIND** — Private conversation memory for Omi and browser transcripts. React, FastAPI, Supabase Auth, Qdrant, and Lyzr. The live app offers a read-only sample mode. [Live app](https://omimind.vercel.app/) · [Source](https://github.com/masood-mashu/omimind-2.0)
- **Project Rainfall** — KSP Datathon prototype for routing natural-language questions across structured queries, relationship analysis, timelines, and narrative retrieval. [Demo](https://project-rainfall-60079554686.development.catalystserverless.in/app/index.html) · [Source](https://github.com/masood-mashu/datathon-2026)
- **A11yFix** — OpenEnv-style reinforcement-learning environment for sequential accessibility repair. [Source](https://github.com/masood-mashu/a11yfix)
- **RazP** — Payment-recovery prototype that separates AI interpretation from deterministic policy controls. [Demo](https://raz-p.vercel.app/) · [Source](https://github.com/masood-mashu/RazP)

Project descriptions are based on the public source repositories. Counts and event details are shown only where the repository documents them. The diagrams explain how the systems work. Each case study includes a local interactive example with illustrative inputs. See [content and asset sources](PROVENANCE.md).

## Stack

- React 19 + Vite 8
- CSS custom properties and responsive layouts
- Lucide icons
- Node’s built-in test runner

The site has no backend or required runtime secrets. The four font families are self-hosted with system fallbacks. Their SIL Open Font Licences are included in public/fonts.

## Local development

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

## Verification

```bash
npm test
npm run lint
npm run build
```

The test suite checks portfolio content integrity, unique project IDs, secure external URLs, and the included resume file. Browser QA and Lighthouse results should be recorded against the local or preview URL; no Lighthouse score is claimed in this README.

## Deployment

Vercel can deploy the Vite app with the default settings: `npm run build` and `dist` as the output directory. The repository includes a single-page sitemap, robots file, favicon, and social preview graphic under `public/`.

## Contact

- [Email Mohammed](mailto:masoodmashu03@gmail.com)
- [GitHub](https://github.com/masood-mashu)
- [LinkedIn](https://www.linkedin.com/in/mohammed-masood-blr03)
