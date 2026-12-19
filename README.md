# Lucca Del Debbio — portfolio

Personal site built with [Astro 7](https://astro.build), Tailwind CSS 4 and a small client-side script for the archive search.

## Commands

| Command          | Action                                  |
| :--------------- | :-------------------------------------- |
| `pnpm install`   | Install dependencies                    |
| `pnpm dev`       | Start the dev server (`localhost:4321`) |
| `pnpm build`     | Build the site to `./dist/`             |
| `pnpm preview`   | Preview the production build            |
| `pnpm check`     | Type-check `.astro`, `.ts` and `.tsx`   |

## Structure

- `src/content/blog`, `src/content/tags` — content collections (`src/content.config.ts`)
- `src/pages` — `/`, `/archive`, `/about`, `/projects`, `/tags`, `/blog/[id]`, `/maintenance`
- `src/components` — Astro components, including `Card` and `SearchList` (which holds the search script)
- `src/assets/fonts` — self-hosted WOFF2 fonts, wired up through the Astro Fonts API in `astro.config.mjs`
- `public/experiments/cellular-automata` — standalone static experiment
