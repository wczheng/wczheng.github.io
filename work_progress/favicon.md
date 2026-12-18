# Favicon

## Current state

- Replaced the photo favicon with a navy rounded-square, white Z monogram in `public/favicon.svg`; `content/config.toml` selects the asset for the shared metadata in `src/app/layout.tsx`.
- Removed the duplicate hardcoded PNG icon link; Next.js metadata is the single icon declaration for every page.
- Removed the obsolete `public/favicon.png`; profile photographs are unchanged.
- Existing `.github/workflows/deploy.yml` builds and deploys GitHub Pages on pushes to `main`.

## Verification

- Local SVG rendering at 16 px and 256 px succeeded; preview and final diff reviewed. `git diff --check` passed.
- Commit `c688fcb` pushed to `main`; [GitHub Actions run 50367708657](https://github.com/wczheng/wczheng.github.io/actions/runs/50367708657) completed successfully, including the production build and Pages deployment.
- Live checks passed: homepage and `/favicon.svg` both return HTTP 200; homepage declares the SVG favicon without the old PNG reference; deployed SVG exactly matches the local asset.
- Complete. No further implementation steps; browser cache refresh may be needed on existing tabs.
