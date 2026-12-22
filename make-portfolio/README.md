# Make portfolio

This React and Vite portfolio lives alongside the Hugo site at the repository root. Figma Make previews the React app. The existing GitHub Pages workflow still builds and deploys only Hugo.

Run these commands from `make-portfolio/` with Node 22 and pnpm 10:

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm exec tsc --noEmit
pnpm build
```

For a standalone static build served from the root of a separate site, run:

```sh
pnpm exec vite build --config vite.github.config.ts
node scripts/pages-routes.mjs
```

The second command creates HTML entry points for direct links into the React portfolio. The output is in `dist/`; this branch does not publish that output to the Hugo site.
