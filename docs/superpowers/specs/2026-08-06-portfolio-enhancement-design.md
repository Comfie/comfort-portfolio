# Portfolio Enhancement — Design

**Date:** 2026-08-06
**Site:** https://comfort-portfolio-one.vercel.app
**Repo:** `Comfie/comfort-portfolio`

## Goal

Make the portfolio competitive when shared with recruiters, hiring managers, and
prospective freelance clients. Primary audience is job-seeking; freelance is secondary.

## Constraints

- `next.config.js` sets `output: "export"`. Everything must be statically generated
  at build time. No route handlers, no server actions, no runtime image generation.
- Existing visual direction (dark editorial, Syne / DM Sans / JetBrains Mono, `#FF6B35`
  accent, noise texture, scroll reveals) is working and is not being redesigned.
- Client name for the PVMS project stays anonymised: "a Johannesburg-based commercial
  property valuation firm with a 50-year history."

## Problems being solved

1. **Shared links have no preview.** No OG image, no `metadataBase`, no favicon.
   Every share to LinkedIn / WhatsApp / Slack renders as a bare box.
2. **No depth.** All eight projects are three-line cards. The PVMS work (~13,300 lines
   of C#, 38 endpoints, five auto-detected Excel formats, 78 backend tests, a
   derived-status architecture decision that removed a recurring manual task) is
   compressed to four sentences and reads no differently from a brochure site.
3. **Stale positioning.** Hero claims "4+ Live SaaS Projects" against eight projects
   with five live URLs. The compliance / AI / sanctions-screening work — the most
   marketable current experience — appears only in an Experience bullet.
4. **Performance, correctness, and accessibility gaps.** Detailed below.

## Architecture

### Data layer

**New: `app/data/projects.ts`** — single source of truth, a plain (non-client) module.

```ts
export type ProjectLinks = { github?: string; live?: string };

export type CaseStudy = {
  role: string;              // e.g. "Sole developer — architecture through deployment"
  problem: string[];         // paragraphs
  built: { heading: string; body: string }[];
  architecture: string[];
  impact: string[];
  stackGroups: { label: string; items: string[] }[];
  metrics: { label: string; value: string }[];
};

export type Project = {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  description: string;       // card blurb
  stack: string[];
  status: "Live" | "In Development" | "Personal Project" | "Delivered";
  highlight: boolean;
  links: ProjectLinks;
  caseStudy?: CaseStudy;
};
```

`Projects.tsx` stops owning content and imports from here. It stays `"use client"`
for its hover state; the data module does not.

### Case study pages

**New: `app/work/[slug]/page.tsx`**

- `generateStaticParams()` returns only projects where `caseStudy` is defined.
- `generateMetadata()` produces per-page title, description, and OG tags.
- Sections render in order: problem → what I built → architecture → impact →
  tech stack → by the numbers. Sections are skipped when their data is absent.
- Back-link to `/#projects`.

**Case studies written for three projects:**

| Slug | Project | Source material |
|---|---|---|
| `pvms` | Property Valuation Management System | Full write-up supplied by user |
| `ignacheck` | AI-Powered Compliance Audit Platform | CV bullets + existing card copy |
| `dominiondesk-core` | Personal Finance Dashboard | Project README supplied by user |

The remaining five projects (DominionDesk, Jadde Apartments, Hello Doctor, SANSA,
MelCrochet) stay as cards. Three strong case studies beat eight padded ones, and the
schema makes adding more a data-only change.

Cards for projects with a `caseStudy` gain a "Read case study →" link.

### Metadata and sharing

- **New `app/lib/site.ts`** — exports `SITE_URL = "https://comfort-portfolio-one.vercel.app"`.
  Single constant to change on a custom-domain move.
- **New `app/icon.tsx`** — CN monogram favicon, accent background, generated at build.
- **New `app/opengraph-image.tsx`** — site-wide 1200×630 preview: name, title,
  key technologies, accent rule on the dark background.
- **New `app/work/[slug]/opengraph-image.tsx`** — per-case-study preview with the
  project name and tagline.
- **`app/layout.tsx`** — add `metadataBase`, `twitter` card metadata, and a JSON-LD
  `Person` block (name, job title, location, `sameAs` for GitHub and LinkedIn) so
  search engines connect the site to the name.
- **New `app/sitemap.ts`** and **`app/robots.ts`** — both are supported under
  `output: "export"` and emit static files.

OG image generation uses `next/og`'s `ImageResponse` in the file conventions above.
Next prerenders these at build time under static export. If the build proves
otherwise, the fallback is committed static PNGs referenced from `metadata.openGraph.images`.

### Content and positioning

**`Hero.tsx`**
- Typewriter roles gain "Compliance Platform Engineer" and "AI Integration Engineer".
- Bio leads with regulated-industry work: compliance, fintech, and banking, and
  mentions microservices and AWS alongside .NET and Angular.
- Stats row corrected: "4+ Live SaaS Projects" becomes "8 Projects Shipped". The
  other three stats (7+ years, 95% on-time delivery, 25% DB performance gain) are
  supported by the CV and stay.

**`About.tsx`**
- Third paragraph reframed so current Luna work (microservices compliance platform,
  sanctions and registry integrations, AI screening, bank KYC) is stated before the
  personal projects.
- AWS Cloud Practitioner tag reads as certified, matching the updated CV, rather
  than in-progress.

### Cleanup

| Issue | Fix |
|---|---|
| `globals.css:1` loads fonts via `@import url(...)` — render-blocking waterfall | Replace with `next/font/google` in `layout.tsx`, wiring the existing `--font-syne` / `--font-dm-sans` / `--font-jetbrains` CSS variables |
| `grain` keyframe lives only in `tailwind.config.ts`; nothing uses `animate-grain`, so Tailwind tree-shakes it and `.noise::before` animates a keyframe that is absent from the compiled CSS | Define `@keyframes grain` directly in `globals.css` |
| `Cursor.tsx` never cancels its `requestAnimationFrame` loop and never removes the `mouseenter` / `mouseleave` listeners | Store the frame id and `cancelAnimationFrame` on cleanup; remove all listeners |
| Custom cursor renders on touch devices | Guard on `matchMedia("(pointer: fine)")`; render nothing otherwise |
| `body { cursor: none }` applies unconditionally | Scope it inside `@media (pointer: fine)` so touch and assistive contexts keep the native cursor |
| No `prefers-reduced-motion` handling anywhere | Global block disabling the marquee, grain, orb drift, and reveal translation; typewriter renders its final string immediately |
| `.reveal` starts at `opacity: 0` and stays invisible if IntersectionObserver never fires | Invert the default: `.reveal` is visible in plain CSS. `page.tsx` adds a `js-reveal` class to `<html>` in its effect *before* observing, and the hidden-then-animate rules are scoped to `.js-reveal .reveal`. Content is therefore never permanently invisible without JS |
| Mobile menu button lacks `aria-expanded` | Add it, plus `aria-controls` on the panel |
| ~40 inline `style={{ fontFamily }}` props bypass the existing `font-display` / `font-body` / `font-mono` Tailwind tokens | Replace with the token classes |

## Explicitly out of scope

- Testimonials — no quotes available to publish.
- Blog — ongoing maintenance burden, not required for the stated goal.
- Contact form — `output: "export"` would require a third-party service, and the
  existing email / phone / WhatsApp buttons convert better.
- Visual redesign — the current direction works.

## Success criteria

1. Pasting the site URL into LinkedIn or WhatsApp renders a designed preview card
   with an image, title, and description.
2. `/work/pvms`, `/work/ignacheck`, and `/work/dominiondesk-core` build as static
   pages, each with its own title, description, and OG image.
3. `npm run build` completes with no TypeScript or ESLint errors and emits the
   case-study routes plus `sitemap.xml` and `robots.txt` into `out/`.
4. No Google Fonts request appears in the network waterfall on first load.
5. `@keyframes grain` is present in the compiled CSS.
6. With `prefers-reduced-motion: reduce` set, the marquee and grain are static and
   all content is readable.
7. On a touch device, the native cursor behaviour is unaffected and no custom
   cursor elements render.
8. Hero and About contain no claim contradicted by the current project list or CV.
