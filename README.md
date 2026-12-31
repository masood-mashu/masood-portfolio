# Mohammed Masood · Portfolio V2

[Live site](https://mohdmasood.vercel.app/) · [Design](DESIGN.md) · [Sources and rights](PROVENANCE.md) · [Changes](CHANGELOG.md)

A static React 19 and Vite 8 portfolio with a paper plane, scroll scenes, interactive point clouds and six shareable case studies. No server functions, API keys or database are required. Project examples run in the browser.

## Develop

Use Node 24.x. The tested patch is in `.nvmrc` and the npm lockfile is committed. Vite 8.4.1 accepts Node `^20.19.0 || >=22.12.0`. This repository uses one supported major for development, builds and CI.

```sh
git clone --single-branch --branch portfolio-v2 https://github.com/masood-mashu/masood-portfolio.git
cd masood-portfolio
nvm install
nvm use
npm ci
npm run dev
```

## Verify a production build

```sh
npm audit --audit-level=high
npm run check
npx playwright install --with-deps chromium firefox webkit
npm run test:browser -- --project=chromium --project=firefox --project=webkit --project=android --project=iphone
```

`npm run check` stops on a lint, Node test or production build failure. The browser suite starts a Vite preview on port 4173. Run `npm run preview` separately for inspection. `PORTFOLIO_URL` points Playwright at an already running build. Set `PW_CHROMIUM` only to override Playwright's Chromium executable.

The complete `npm run test:browser` suite also needs Google Chrome and Microsoft Edge. The V2 workflow checks for both and installs missing channels. Mobile projects emulate Pixel 7 and iPhone 14. Layout checks cover 320, 375, 390, 430, 768, 1024, 1440 and 1920 px plus an 844 × 390 landscape viewport. Axe runs against light and dark pages and the first project dialog. Also check keyboard focus, diagrams, zoom, contrast over moving backgrounds and real devices manually.

Visual references use Chromium on Linux with reduced motion and local fonts. Review differences before regenerating them. The comparison accepts up to 1.2% different pixels at a 0.22 per-pixel threshold. To refresh reviewed references run `npx playwright test --project=chromium e2e/visual.spec.js --update-snapshots`. To refresh the share image with the current assets run `node scripts/social.js`.

## Update a project

1. Give it a permanent lowercase slug in `src/data/projects.js`. Array order determines the deck. The `featured` flag marks priority independently of position. Source and live URLs must use HTTPS. A documented academic project may omit a public repository.
2. Add a matching study in `src/data/studies.js`. Include a problem, contribution, decision and examples with unique labels. Label illustrative data and link measured results to their evidence. Keep metrics scoped to the measured policy or release.
3. Add optional artwork in `ProjectArt.jsx` and an icon keyed by slug in `Projects.jsx`. The generic system map remains available. Review `tests/projects.test.js` for intentional order changes.
4. Build and check `/work/<slug>`, refresh, Back, Forward, Escape and tab focus. The build rejects malformed records, missing studies and duplicate slugs.

`scripts/pages.js` emits static HTML and a sitemap using `src/data/metadata.js`. Direct requests receive project text, canonical links, social metadata and JSON-LD. The native dialog and history API handle in-page navigation. Unknown paths should return 404. Keep `public/robots.txt` and the résumé in sync with the V2 origin.

## Motion and layout

`src/route.js` contains the pure path calculation. `src/flight.js` measures only the current shell, validates hooks and manages animation state. `src/useMotion.js` responds to system motion changes and manual pause. Preserve the scene hooks in [DESIGN.md](DESIGN.md). `field.js` samples and renders the canvas and `Sculpture.jsx` owns input, quality and visibility. The theme persists locally when storage is available.

## Release boundary

Work on `portfolio-v2` exclusively. The workflow in `.github/workflows` runs on pushes and pull requests targeting this branch. It has read-only repository access and does not publish.

V2 has its own Vercel project, `mohdmasood`, with a build guard for `portfolio-v2`. Automatic Git deployments of this branch are disabled in `vercel.json` to avoid triggering a second build on the existing project. Release explicitly to the V2 project from the verified Git SHA on `portfolio-v2`. Never promote this code through the original project. Confirm the deployment is READY, the alias and source SHA match, all six routes open, unknown paths return 404 and the headers in `vercel.json` reach the HTML. Roll back by promoting a previous known-good V2 deployment **within that project**.

The policy limits scripts to the same origin. Inline style attributes support React and the animation engine. Keep policies synchronized with browser tests. Hashed bundles use immutable caching. Audit the lockfile on each dependency change. An additional local history check can be run with `gitleaks git --redact --log-opts=--all .`.
