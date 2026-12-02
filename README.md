# Comfort Nyatsine | Engineering Portfolio

A Next.js and TypeScript portfolio covering production engineering, technical leadership and independent product work.

## Run locally

Use Node.js 18.17 or later and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

Next.js writes the static site to `out/`. Vercel serves the generated social preview images with the headers in `vercel.json`. The favicon is a static image at `app/icon.png`.

## Update content

- `app/sections/` contains the homepage copy and layout.
- `app/data/projects.ts` and `app/data/leadership-projects.ts` contain project summaries and case studies.
- `app/work/` contains the case-study pages and their social images. When adding a case study, register its slug in `CASE_STUDY_SLUGS` so it appears in the sitemap.
- `app/lib/site.ts` holds shared metadata and links.
- `public/Comfort_Nyatsine_CV.pdf` is the downloadable CV.
