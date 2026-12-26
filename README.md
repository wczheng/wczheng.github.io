# wczheng.github.io

The homepage of Weicheng Zheng, https://wczheng.github.io. A static Next.js site: the profile stays on the left, the sections pass on the right.
White, one typeface, black and grey; the only color comes from the pictures.

## Change the content

| What | Where |
|---|---|
| Name, title, links, photo, date of the last update, order of the sections | `content/config.toml` |
| Research interests, the text about me, news, logos | `content/about.toml`, `bio.md`, `news.toml`, `affiliations.toml` |
| Publications | `content/publications.bib` |
| Projects | `content/projects.toml` |
| Awards, service | `content/awards.toml`, `content/services.toml` |

- **A publication** is a BibTeX entry. In `author`, `*` marks the corresponding author and `#` equal contribution. `url`, `doi` and `code` become the links, `description` the text, `abstract` what opens behind "Abstract",
  `display_order` the place in the list, and `preview` a picture in `public/previews/` ([how they were made](docs/pictures.md)).
- **A project** is an `[[items]]` block; its first link is also the one behind the title.
- **A section** is an entry under `[[navigation]]` and a file `content/<target>.toml` whose `type` is `about`, `publication`, `project` or `list`. It also gets a page of its own, `/<target>/`; add that to `src/app/sitemap.ts`.

## Change the design

`src/app/globals.css` holds all styles, `src/app/layout.tsx` the profile and the footer, `src/components/sections.tsx` the sections.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

A push to `main` builds and publishes the site (`.github/workflows/deploy.yml`).

## Credits

Built from the [PRISM](https://github.com/xyjoey/PRISM) template (MIT, see `LICENSE`). Typeface: Geist, SIL Open Font License (`src/app/fonts/OFL.txt`).
