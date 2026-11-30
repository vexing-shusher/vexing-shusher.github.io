# Yury Davydov

Personal site for [vexing-shusher.github.io](https://vexing-shusher.github.io). Static export of a Next.js app.

## Run

Use Node.js 26 (`node -v` prints `v26.`).

```bash
npm ci
npm run dev
```

`npm run check` scans the public copy, the bibliography count, and theme contrast. `npm run build` runs that check, then writes the site to `out/`. Preview the export with `npx serve out`.

## Edit a project

Change one file in `content/projects/`. Keep the filename and the `slug` the same. The body stays three sections, in this order: The problem, What I did, How it went. The home page features three slugs, set in `FEATURED_SLUGS` in `lib/projects.ts` (`llm-serving`, `voice-tutor`, `clickhouse-ai-cache`). The projects page lists all of them. To add a new project, also add its slug to `ALLOWED` in `lib/projects.ts` and its path to `INDEXABLE_PATHS` in `lib/metadata.ts`.

## Swap a CV

Replace the file and keep the name:

- `public/cv/Yury_Davydov_AI_Engineer.pdf`
- `public/cv/Yury_Davydov_Full_Stack.pdf`

## Publish

Once, in the GitHub repo: Settings → Pages → Source → GitHub Actions. After that, a push to `master` runs `.github/workflows/deploy.yml`.
