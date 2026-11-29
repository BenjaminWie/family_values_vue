# Familienwerte

The four values of Familie Wiedenbrueg — selbstwirksam, gemeinsam, verantwortlich, dankbar — as a small static site: <https://benjaminwie.github.io/family_values_vue/>

Vue 3 (`<script setup>`, TypeScript), Vue Router, Tailwind CSS 4, Vite. Node 22+.

```sh
git lfs install   # once; family.mp3 is stored in Git LFS
npm install
npm run dev
```

| Command              | What it does                         |
| -------------------- | ------------------------------------ |
| `npm run dev`        | Dev server with hot reload           |
| `npm run build`      | Type-check and build into `dist/`    |
| `npm run preview`    | Serve the production build locally   |
| `npm test`           | Unit tests (Vitest)                  |
| `npm run lint`       | ESLint                               |

## Structure

```
src/
  content/values.ts   All texts, images and source links. Edit content here.
  content/links.ts    Link and title helpers
  views/              HomeView (the four stripes), ValueView (one value in depth)
  components/         ValueBand, AudioPlayer, ExternalLink, HouseMark
  router/             Hash routes: #/ and #/wert/<slug>
  styles/main.css     Design tokens (colours, type) and the few custom classes
public/family.mp3     The family song (Git LFS)
```

## Deployment

Pushing to `main` builds, tests and deploys through `.github/workflows/deploy.yml` using GitHub's own Pages actions. The repository's Pages source must be set to **GitHub Actions** (Settings → Pages).

## Security notes

- A Content Security Policy is injected into `index.html` at build time (`vite.config.ts`); scripts, styles, fonts and media load from the site itself only.
- Fonts are self-hosted, so no visitor data goes to third parties.
- External links are https-only and open with `rel="noopener noreferrer"`.
- CI runs `npm audit`; Dependabot updates npm packages and the SHA-pinned actions weekly.
