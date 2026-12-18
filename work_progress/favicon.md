# Favicon

## Current state

- Replaced the photo favicon with a navy rounded-square, white Z monogram in `public/favicon.svg`; `content/config.toml` selects the asset for the shared metadata in `src/app/layout.tsx`.
- Removed the duplicate hardcoded PNG icon link; Next.js metadata is the single icon declaration for every page.
- Removed the obsolete `public/favicon.png`; profile photographs are unchanged.
- Existing `.github/workflows/deploy.yml` builds and deploys GitHub Pages on pushes to `main`.

## Verification and next steps

- Local SVG rendering at 16 px and 256 px succeeded; preview and final diff reviewed. `git diff --check` passed.
- Push and GitHub Pages deployment: pending; verify the Actions result and the live favicon.
