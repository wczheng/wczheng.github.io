# Project-page style

Status: accepted by the owner, built and checked locally, pushed to `main` on 2026-12-27. Live pages: not verified yet.

## Decisions

- The project page is the model for the look (white, one typeface, few words, much space, real pictures), not for the layout. A first design that took over its layout was turned down on 2026-12-27: a personal homepage has no name as a giant title, no film on the first screen and no large figures.
- Black on white and nothing that moves: films and interactive figures belong on the project pages.
- The photo is as large as on the old site: 256 px, the width of the left column.
- The logos of the affiliations keep their own colors.
- The profile stays fixed on the left; the sections of the old site stand on the right, in their old order: About, News, Publications, Projects, Awards, Academic Service, Affiliations.

## Current state

- Texts are the ones of the old site. Changed: "DOI" is called "Paper"; awards are three dated lines without the title "Honors & Scholarships"; service is one line, "Reviewer: CVPR, ICLR, CoRL, ICME"; AgenticDrive has a link to its project page.
- The pictures of the papers are small stills of real scenes in place of the cropped method figures ([sources](../docs/pictures.md)); the photo is the same one, cropped closer.
- The list of sections under the profile marks the one that is being read. "Abstract" and "BibTeX" open in place.
- Phones: photo and name side by side at the top, then the sections; no list of sections, no research interests (the text says them). The profile always fits into the window: below 860 px of height it gets less space, below 780 px it leaves out the research interests, below 670 px the photo is smaller.
- Gone with the template's interface: dark mode, like button, language switch (was off), search on the publications page, Tailwind and the icon and animation packages.
- Not used any more, left in place: `content_zh/`, `content/cv.*`, `content/teaching.toml`, `docs/deployment*.md`, `README_cn.md`, `CHANGELOG.md`, `screenshot.png`, `logo.png`, `public/papers/`, `public/bio.jpg`, `public/profile_picture.jpg`.

## Verification

- `npm run build` passes with lint and type check; first load 102 kB of scripts (old site 194 kB).
- Chromium at 360, 390, 900, 1366 × 650, 1440 and 1920 px: no sideways scroll, no console errors, nothing loaded from other sites; the marker follows the reader through all five sections, clicks land on their headings, abstract, citation and its copy button work, all five pages answer.
- Not checked: Safari, a real phone.

## Next steps

1. Compare the live pages with the build.
2. Delete what is no longer used, if the owner agrees.
