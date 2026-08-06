# Portfolio Enhancement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the portfolio competitive when shared with recruiters and clients by adding link previews, three deep case-study pages, sharper positioning, and a correctness/accessibility cleanup.

**Architecture:** Project content moves out of the `"use client"` `Projects.tsx` into a plain `app/data/projects.ts` module, which both the card grid and new statically-generated `/work/[slug]` case-study routes read from. Sharing metadata (favicon, OG images, sitemap, robots, JSON-LD) is added using Next's file conventions, all prerendered at build time under `output: "export"`.

**Tech Stack:** Next.js 14.2.5 (App Router, static export), React 18, TypeScript 5, Tailwind CSS 3.4, `next/font/google`, `next/og`.

## Global Constraints

- **Node v22.19.0, Next.js 14.2.5.** Do not upgrade either.
- **`next.config.js` sets `output: "export"`.** No route handlers, no server actions, no middleware, no runtime image optimization. Everything prerenders at build time.
- **Commit each task on `main`.** The user gave explicit consent for this run. Each task ends with a commit using the conventional-commit message supplied in its final step. Never add `Co-authored-by`, `Authored-by`, or any AI attribution line to a commit message.
- **No test framework exists in this repo** (no `test` script, no jest/vitest). The verification cycle for every task is `npm run build` plus a concrete assertion against `out/` or the compiled CSS/HTML. Every task states the exact command and the exact expected output. Do not add a test framework — it is out of scope.
- **Site URL is `https://comfort-portfolio-one.vercel.app`** (no trailing slash in the constant).
- **PVMS client stays anonymised.** Use "a Johannesburg-based commercial property valuation firm with a 50-year history". Never write the client's registered company name or its acronym in any site-facing file.
- **Do not redesign.** Keep the existing palette (`bg #080808`, `surface #111111`, `border #1e1e1e`, `accent #FF6B35`, `text #F2EDE4`, `muted #666666`), the Syne/DM Sans/JetBrains Mono pairing, and the existing section rhythm.
- **`out/` is gitignored.** Never stage it.

## File Structure

| File | Status | Responsibility |
|---|---|---|
| `app/lib/site.ts` | Create | `SITE_URL` constant and shared site metadata strings |
| `app/data/projects.ts` | Create | All project + case-study content; the single source of truth |
| `app/icon.tsx` | Create | Build-time favicon (CN monogram) |
| `app/opengraph-image.tsx` | Create | Site-wide 1200×630 share card |
| `app/sitemap.ts` | Create | Static sitemap covering `/` and each case study |
| `app/robots.ts` | Create | Static robots.txt pointing at the sitemap |
| `app/work/[slug]/page.tsx` | Create | Case-study page + `generateStaticParams` + `generateMetadata` |
| `app/work/[slug]/opengraph-image.tsx` | Create | Per-case-study share card |
| `app/layout.tsx` | Modify | `metadataBase`, fonts via `next/font`, JSON-LD Person |
| `app/globals.css` | Modify | Drop `@import`, add `grain` keyframe, reduced-motion, scope `cursor: none`, invert `.reveal` |
| `app/page.tsx` | Modify | Add `js-reveal` class before observing |
| `app/components/Cursor.tsx` | Modify | `pointer: fine` guard, cancel rAF, remove listeners |
| `app/components/Nav.tsx` | Modify | `aria-expanded` / `aria-controls` |
| `app/sections/Projects.tsx` | Modify | Import data, add "Read case study" links |
| `app/sections/Hero.tsx` | Modify | Roles, bio, corrected stats |
| `app/sections/About.tsx` | Modify | Lead with compliance/AI work, AWS cert wording |

---

### Task 1: Site constants and metadata foundation

Establishes `SITE_URL` (which every later task imports), fixes the `metadataBase`
build warning, adds the favicon, sitemap, robots, and JSON-LD.

**Files:**
- Create: `app/lib/site.ts`
- Create: `app/icon.tsx`
- Create: `app/sitemap.ts`
- Create: `app/robots.ts`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces: `SITE_URL: string`, `SITE_NAME: string`, `SITE_TITLE: string`, `SITE_DESCRIPTION: string` from `app/lib/site.ts`. Tasks 2, 8, and 9 import these.

- [ ] **Step 1: Create the site constants module**

Create `app/lib/site.ts`:

```ts
export const SITE_URL = "https://comfort-portfolio-one.vercel.app";
export const SITE_NAME = "Comfort Nyatsine";
export const SITE_TITLE = "Comfort Nyatsine — Senior Full Stack Developer";
export const SITE_DESCRIPTION =
  "Senior Full Stack Software Engineer with 7+ years building enterprise systems for compliance, fintech, and banking. .NET, Angular, microservices, AWS. Johannesburg, South Africa.";
```

- [ ] **Step 2: Create the favicon**

Create `app/icon.tsx`. Next renders this at build time into a real icon file:

```tsx
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FF6B35",
          color: "#080808",
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: "-0.05em",
        }}
      >
        CN
      </div>
    ),
    size
  );
}
```

- [ ] **Step 3: Create the sitemap**

Create `app/sitemap.ts`. Case-study routes are added in Task 8; for now list only `/`:

```ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
```

- [ ] **Step 4: Create robots.txt**

Create `app/robots.ts`:

```ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
```

- [ ] **Step 5: Wire metadataBase and JSON-LD into the layout**

In `app/layout.tsx`, replace the `metadata` export and the `<body>` with:

```tsx
import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from "./lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Comfort Nyatsine",
    "Full Stack Developer",
    "Senior Developer",
    ".NET",
    "Angular",
    "Microservices",
    "Compliance Engineering",
    "Johannesburg",
    "South Africa",
  ],
  authors: [{ name: SITE_NAME }],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_ZA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  jobTitle: "Senior Full Stack Software Engineer",
  url: SITE_URL,
  email: "mailto:comfynyatsine@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Johannesburg",
    addressCountry: "ZA",
  },
  sameAs: [
    "https://github.com/comfie",
    "https://www.linkedin.com/in/comfort-nyatsine/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="noise">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 6: Build and verify**

Run: `npm run build`

Expected: build succeeds AND the `metadataBase property in metadata export is not set`
warning that appeared in the baseline build is **gone**.

Then run:

```bash
ls out/sitemap.xml out/robots.txt && \
find out -iname "icon*" && \
grep -c "application/ld+json" out/index.html
```

Expected: both files listed, an icon file found, and `1` for the JSON-LD count.

- [ ] **Step 7: Commit**

```bash
git add app/lib/site.ts app/icon.tsx app/sitemap.ts app/robots.ts app/layout.tsx
git commit -m "feat: add site metadata foundation — metadataBase, favicon, sitemap, robots, JSON-LD"
```

---

### Task 2: Site-wide Open Graph image

The single highest-impact change: shared links currently render as a bare box.

**Files:**
- Create: `app/opengraph-image.tsx`

**Interfaces:**
- Consumes: `SITE_NAME` from `app/lib/site.ts` (Task 1).
- Produces: a build-time `/opengraph-image` PNG that `metadata.openGraph` picks up automatically via Next's file convention. No export other tasks import.

- [ ] **Step 1: Create the OG image**

Create `app/opengraph-image.tsx`. This was verified to prerender under `output: "export"`:

```tsx
import { ImageResponse } from "next/og";
import { SITE_NAME } from "./lib/site";

export const alt = "Comfort Nyatsine — Senior Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#080808",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div style={{ width: "48px", height: "3px", background: "#FF6B35" }} />
          <div
            style={{
              color: "#FF6B35",
              fontSize: "24px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            Johannesburg, South Africa
          </div>
        </div>

        <div
          style={{
            color: "#F2EDE4",
            fontSize: "104px",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          {SITE_NAME}
        </div>

        <div
          style={{
            color: "#F2EDE4",
            opacity: 0.65,
            fontSize: "40px",
            marginTop: "20px",
          }}
        >
          Senior Full Stack Engineer
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "56px",
            flexWrap: "wrap",
          }}
        >
          {[".NET", "Angular", "Microservices", "AWS", "Next.js"].map((t) => (
            <div
              key={t}
              style={{
                color: "#FF6B35",
                fontSize: "26px",
                border: "1px solid #FF6B3555",
                background: "#FF6B3510",
                padding: "10px 20px",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
```

- [ ] **Step 2: Build and verify the PNG is real**

Run:

```bash
npm run build && file out/opengraph-image
```

Expected: `out/opengraph-image: PNG image data, 1200 x 630, 8-bit/color RGBA, non-interlaced`

- [ ] **Step 3: Verify the meta tag resolves to an absolute URL**

Run: `grep -o 'og:image[^>]*' out/index.html | head -5`

Expected: contains `https://comfort-portfolio-one.vercel.app/opengraph-image`.
If it shows `localhost:3000`, Task 1's `metadataBase` was not applied — fix that first.

- [ ] **Step 4: Commit**

```bash
git add app/opengraph-image.tsx
git commit -m "feat: add site-wide Open Graph share image"
```

---

### Task 3: Self-host fonts with next/font

Removes the render-blocking Google Fonts `@import` waterfall.

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css:1` (delete the `@import` line)

**Interfaces:**
- Consumes: nothing new.
- Produces: CSS variables `--font-syne`, `--font-dm-sans`, `--font-jetbrains` on `<html>`, which `tailwind.config.ts` already maps to `font-display` / `font-body` / `font-mono`. Task 11 depends on these being present.

- [ ] **Step 1: Add the font imports to the layout**

At the top of `app/layout.tsx`, below the existing imports:

```tsx
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});
```

- [ ] **Step 2: Apply the variables to `<html>`**

Change the opening `<html>` tag to:

```tsx
<html
  lang="en"
  suppressHydrationWarning
  className={`${syne.variable} ${dmSans.variable} ${jetbrains.variable}`}
>
```

- [ ] **Step 3: Remove the CSS @import and the now-duplicate variables**

In `app/globals.css`, delete line 1 (the `@import url('https://fonts.googleapis.com/...')`).

Then delete the `:root` block on lines 7-11 that hardcodes the three font variables —
`next/font` now supplies them. Leave `@tailwind base/components/utilities` untouched.

Update the `body` rule so it uses the variable rather than the literal family:

```css
body {
  background: #080808;
  color: #F2EDE4;
  font-family: var(--font-dm-sans), sans-serif;
  overflow-x: hidden;
}
```

Note: the `cursor: none` declaration is deliberately removed here — Task 4 reintroduces
it scoped inside a media query.

- [ ] **Step 4: Repoint all 60 inline `fontFamily` props at the CSS variables**

**This step is mandatory, not cleanup.** `next/font` registers each family under a
generated name (e.g. `__Syne_abc123`), not under `Syne`. The moment Step 3 deletes the
`@import`, every inline `style={{ fontFamily: 'Syne, sans-serif' }}` stops resolving and
silently falls back to the system sans-serif. There are 60 such references across the
`app/` tree — 27 for Syne and 33 for JetBrains Mono, in both quote styles.

Run all four replacements:

```bash
cd /Users/comfort/Projects/personal/comfort-portfolio
grep -rl "fontFamily" app/ | xargs sed -i '' \
  -e "s/fontFamily: 'Syne, sans-serif'/fontFamily: 'var(--font-syne), sans-serif'/g" \
  -e 's/fontFamily: "Syne, sans-serif"/fontFamily: "var(--font-syne), sans-serif"/g' \
  -e "s/fontFamily: 'JetBrains Mono, monospace'/fontFamily: 'var(--font-jetbrains), monospace'/g" \
  -e 's/fontFamily: "JetBrains Mono, monospace"/fontFamily: "var(--font-jetbrains), monospace"/g'
```

- [ ] **Step 5: Verify no literal font names remain**

Run:

```bash
grep -rn "fontFamily: ['\"]Syne\|fontFamily: ['\"]JetBrains" app/ || echo "CLEAN"
```

Expected: `CLEAN`

Then confirm the replacements landed on all 60:

```bash
grep -ro "var(--font-syne)" app/ | wc -l
grep -ro "var(--font-jetbrains)" app/ | wc -l
```

Expected: `27` and `33` respectively.

- [ ] **Step 6: Build and verify no Google Fonts request remains**

Run:

```bash
npm run build && grep -r "fonts.googleapis.com" out/ | wc -l
```

Expected: `0`

- [ ] **Step 7: Verify fonts are actually self-hosted**

Run: `find out/_next/static/media -name "*.woff2" | wc -l`

Expected: a number greater than `0`.

- [ ] **Step 8: Verify the fonts actually render**

This is the check that catches a broken migration. Confirm the generated family name
reaches the markup:

```bash
grep -o "__Syne[^\"' ]*" out/index.html | head -1
```

Expected: a generated class or family name containing `__Syne`. If this returns nothing,
the `syne.variable` class was not applied to `<html>` in Step 2 — fix before continuing.

- [ ] **Step 9: Commit**

```bash
git add app/layout.tsx app/globals.css app/sections app/components
git commit -m "perf: self-host fonts via next/font and repoint inline styles at CSS variables"
```

---

### Task 4: CSS correctness — grain, reduced motion, cursor scoping, reveal failsafe

Four independent CSS defects, fixed together because they all live in one file and
share one verification build.

**Files:**
- Modify: `app/globals.css`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces: a `js-reveal` class applied to `document.documentElement` by `page.tsx`. Nothing else depends on it.

- [ ] **Step 1: Define the missing `grain` keyframe**

`tailwind.config.ts` defines `grain` but nothing uses `animate-grain`, so Tailwind
tree-shakes it and `.noise::before` animates a keyframe absent from the compiled CSS.

Append to `app/globals.css`:

```css
@keyframes grain {
  0%, 100% { transform: translate(0, 0); }
  10% { transform: translate(-2%, -3%); }
  20% { transform: translate(3%, 1%); }
  30% { transform: translate(-1%, 4%); }
  40% { transform: translate(4%, -2%); }
  50% { transform: translate(-3%, 3%); }
  60% { transform: translate(2%, -4%); }
  70% { transform: translate(-4%, 1%); }
  80% { transform: translate(1%, 3%); }
  90% { transform: translate(3%, -1%); }
}
```

- [ ] **Step 2: Scope `cursor: none` to fine pointers**

Task 3 removed `cursor: none` from `body`. Add it back, scoped, in `app/globals.css`:

```css
@media (pointer: fine) {
  body { cursor: none; }
}
```

- [ ] **Step 3: Invert the `.reveal` default so content cannot be permanently invisible**

Replace the existing `.reveal` / `.reveal.visible` and `.stagger` rules in
`app/globals.css` with versions scoped behind `.js-reveal`:

```css
/* Visible by default — only JS opts into the hide-then-animate behaviour */
.js-reveal .reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}
.js-reveal .reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

.js-reveal .stagger > * {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
```

Then prefix each of the eight existing `.stagger.visible > *:nth-child(N)` rules with
`.js-reveal `, e.g.:

```css
.js-reveal .stagger.visible > *:nth-child(1) { opacity: 1; transform: translateY(0); transition-delay: 0.1s; }
```

…through `:nth-child(8)`.

- [ ] **Step 4: Apply `js-reveal` before observing**

In `app/page.tsx`, inside the existing `useEffect`, add the class as the first statement
so the hide rules only apply once JS is confirmed running:

```tsx
useEffect(() => {
  document.documentElement.classList.add("js-reveal");

  const observer = new IntersectionObserver(
```

The rest of the effect is unchanged.

- [ ] **Step 5: Add the reduced-motion block**

Append to `app/globals.css`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  .marquee-inner { animation: none; }
  .noise::before { animation: none; }
  .orb { filter: blur(80px); }

  .js-reveal .reveal,
  .js-reveal .stagger > * {
    opacity: 1;
    transform: none;
  }
}
```

- [ ] **Step 6: Build and verify the grain keyframe now survives**

Run:

```bash
npm run build && grep -c "keyframes grain" out/_next/static/css/*.css
```

Expected: `1` (the baseline was `0`).

- [ ] **Step 7: Verify the reveal failsafe and cursor scoping**

Run:

```bash
grep -c "js-reveal" out/_next/static/css/*.css && \
grep -c "prefers-reduced-motion" out/_next/static/css/*.css && \
grep -c "pointer: fine" out/_next/static/css/*.css
```

Expected: all three counts greater than `0`.

- [ ] **Step 8: Commit**

```bash
git add app/globals.css app/page.tsx
git commit -m "fix: restore grain keyframe, add reduced-motion support, scope cursor:none, make reveals fail-visible"
```

---

### Task 5: Harden the custom cursor

Keeps the effect on desktop (user's explicit choice) but stops it leaking and stops it
rendering where it makes no sense.

**Files:**
- Modify: `app/components/Cursor.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces: nothing importable.

- [ ] **Step 1: Rewrite Cursor.tsx**

Replace the entire contents of `app/components/Cursor.tsx`:

```tsx
"use client";
import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  // Only run on devices with a precise pointer and no reduced-motion preference.
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(finePointer && !reduced);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;
    let frameId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX - 5 + "px";
      cursor.style.top = mouseY - 5 + "px";
    };

    const animate = () => {
      followerX += (mouseX - followerX - 18) * 0.12;
      followerY += (mouseY - followerY - 18) * 0.12;
      follower.style.left = followerX + "px";
      follower.style.top = followerY + "px";
      frameId = requestAnimationFrame(animate);
    };

    const onMouseEnterLink = () => {
      cursor.style.transform = "scale(2.5)";
      follower.style.transform = "scale(1.5)";
      follower.style.borderColor = "#FF6B35";
    };
    const onMouseLeaveLink = () => {
      cursor.style.transform = "scale(1)";
      follower.style.transform = "scale(1)";
      follower.style.borderColor = "#FF6B3566";
    };

    window.addEventListener("mousemove", onMouseMove);
    frameId = requestAnimationFrame(animate);

    const links = Array.from(
      document.querySelectorAll("a, button, [data-hover]")
    );
    links.forEach((l) => {
      l.addEventListener("mouseenter", onMouseEnterLink);
      l.addEventListener("mouseleave", onMouseLeaveLink);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frameId);
      links.forEach((l) => {
        l.removeEventListener("mouseenter", onMouseEnterLink);
        l.removeEventListener("mouseleave", onMouseLeaveLink);
      });
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  );
}
```

Three fixes versus the original: `cancelAnimationFrame` on teardown, listener removal
on teardown, and the `enabled` guard so nothing renders on touch devices or under
reduced-motion.

- [ ] **Step 2: Remove the now-redundant `cursor-none` utility classes**

`cursor: none` is handled globally by the media query from Task 4. Remove the
`cursor-none` class from these three call sites so touch users get normal affordances:

- `app/sections/Projects.tsx` — the featured card wrapper and the grid card wrapper
- `app/components/Nav.tsx:61` — the mobile hamburger button

Run this to confirm none remain: `grep -rn "cursor-none" app/`

Expected after the edits: no output.

- [ ] **Step 3: Build and verify**

Run: `npm run build`

Expected: succeeds with no TypeScript errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/Cursor.tsx app/sections/Projects.tsx app/components/Nav.tsx
git commit -m "fix: guard custom cursor on touch/reduced-motion and fix rAF + listener leaks"
```

---

### Task 6: Extract the projects data module

Pure refactor. The rendered page must be byte-identical afterwards — this task adds
no features, it only moves content so Task 8 can read it from a non-client module.

**Files:**
- Create: `app/data/projects.ts`
- Modify: `app/sections/Projects.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces:
  - `type ProjectStatus = "Live" | "In Development" | "Personal Project" | "Delivered"`
  - `type ProjectLinks = { github?: string; live?: string }`
  - `type CaseStudy` (shape below)
  - `type Project` (shape below)
  - `const projects: Project[]`
  - `function getProject(slug: string): Project | undefined`
  - `function caseStudyProjects(): Project[]` — only those with a `caseStudy`

  Tasks 8, 9, and 10 import from here.

- [ ] **Step 1: Create the data module with types and the existing eight projects**

Create `app/data/projects.ts`:

```ts
export type ProjectStatus =
  | "Live"
  | "In Development"
  | "Personal Project"
  | "Delivered";

export type ProjectLinks = {
  github?: string;
  live?: string;
};

export type CaseStudy = {
  /** One line on what the engagement was, e.g. "Sole developer — architecture through deployment" */
  role: string;
  /** Paragraphs describing the situation before the work */
  problem: string[];
  /** Each subsection of what was actually built */
  built: { heading: string; body: string }[];
  /** Paragraphs on technical approach */
  architecture: string[];
  /** Bullet outcomes */
  impact: string[];
  /** Grouped technologies, rendered as labelled rows */
  stackGroups: { label: string; items: string[] }[];
  /** Rendered as a two-column figures table; omit if not meaningful */
  metrics: { label: string; value: string }[];
};

export type Project = {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  status: ProjectStatus;
  highlight: boolean;
  links: ProjectLinks;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  // ... see Step 2
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function caseStudyProjects(): Project[] {
  return projects.filter((p) => p.caseStudy);
}
```

- [ ] **Step 2: Move the eight project objects across verbatim, adding a `slug` to each**

Copy the existing `projects` array out of `app/sections/Projects.tsx:5-92` into the
array literal above. Add exactly these slugs, changing no other field:

| number | name | slug |
|---|---|---|
| 01 | Ignacheck | `ignacheck` |
| 02 | DominionDesk | `dominiondesk` |
| 03 | DominionDesk Core | `dominiondesk-core` |
| 04 | Jadde Apartments | `jadde-apartments` |
| 05 | Hello Doctor | `hello-doctor` |
| 06 | Water Quality Analysis (SANSA) | `sansa-water-quality` |
| 07 | Property Valuation Management System | `pvms` |
| 08 | MelCrochet | `melcrochet` |

Do not add any `caseStudy` values yet — Task 7 does that.

- [ ] **Step 3: Point Projects.tsx at the data module**

In `app/sections/Projects.tsx`, delete the local `const projects = [...]` array
(lines 5-92 in the current file) and add at the top, below `"use client"`:

```tsx
import { projects } from "../data/projects";
```

`statusColor` stays where it is. The component body is otherwise unchanged.

- [ ] **Step 4: Build and verify the refactor changed nothing visible**

Run:

```bash
npm run build && grep -c "Property Valuation Management System" out/index.html
```

Expected: build succeeds, and the count is `1` — the project still renders.

Also confirm all eight still render:

```bash
for n in Ignacheck DominionDesk "Jadde Apartments" "Hello Doctor" SANSA "Property Valuation" MelCrochet; do
  printf '%s: ' "$n"; grep -c "$n" out/index.html
done
```

Expected: every line reports a count of at least `1`.

- [ ] **Step 5: Commit**

```bash
git add app/data/projects.ts app/sections/Projects.tsx
git commit -m "refactor: extract project content into app/data/projects.ts"
```

---

### Task 7: Write the three case studies

Content-only task. No components change.

**Files:**
- Modify: `app/data/projects.ts`

**Interfaces:**
- Consumes: `CaseStudy` type from Task 6.
- Produces: `caseStudy` populated on exactly three projects, so `caseStudyProjects()` returns length 3.

- [ ] **Step 1: Add the PVMS case study**

On the project with `slug: "pvms"`, add:

```ts
caseStudy: {
  role: "Sole developer — scoping, architecture, build, data migration, and production deployment",
  problem: [
    "The client is a commercial property valuation firm with over 50 years of trading history and a national database of thousands of properties. Their entire property book lived inside the 'Title Descriptions' module of a general-purpose project management SaaS — a tool never designed to be a valuation database.",
    "Valuations were stored as hardcoded repeating columns, duplicated three times across 'Current', 'Previous' and 'History' blocks. A ninth supplementary valuation would have required restructuring the entire dataset, and every new valuation cycle meant manually shifting data between blocks.",
    "Desktop valuation reports couldn't be attached to the year they belonged to, any bulk update meant exporting the full register to Excel and re-uploading it wholesale, and the firm was paying a recurring per-user licence for a platform whose CRM, invoicing and project features went entirely unused.",
  ],
  built: [
    {
      heading: "Domain model",
      body: "The core architectural decision was moving from a flat column structure to a normalised, year-based relational model. Each valuation is an individual record keyed by year and cycle, with value, category and component breakdowns. Current, Previous and Historical status is derived rather than stored — which eliminated the manual data-shifting entirely and lets the dataset grow without schema changes. Legacy provenance is retained on each record so migrated data stays traceable.",
    },
    {
      heading: "Property register",
      body: "The operational centre of the product: server-side search, sort and pagination handling page sizes up to 5,000 rows, with around 70 query parameters spanning building, billing, contact, valuation, objection and admin fields. On top of that, an advanced filter builder grouped by domain area, a drag-to-reorder column picker with persisted ordering, a year selector that re-projects the dynamic valuation columns, and saved search templates with personal and shared scopes.",
    },
    {
      heading: "Import and migration pipeline",
      body: "The highest-risk subsystem, and the one that made migration off the legacy platform possible. Five different Excel workbook shapes are auto-detected and normalised through a dedicated pipeline. Around it: dry-run validation, staged rows persisted per job, per-row failure capture with reasons, profile-scoped duplicate detection, a job history log, and live progress streamed to the browser over SignalR. Culture is pinned to en-ZA and currency-formatted cells are recovered rather than discarded — both hard-won fidelity fixes now locked behind tests.",
    },
    {
      heading: "Export",
      body: "Four export profiles — standard, custom-column, bulk valuation and bulk supplementary — each honouring the active filter set or an explicit selection, and each written with stable identifiers and a hidden profile marker so an edited workbook round-trips cleanly back in.",
    },
    {
      heading: "Objections and appeals",
      body: "Per-cycle tracking of objection action, reference and details, outcomes, hearing dates, appeal status including third-party, VAB status and Section 78 enquiries, feeding an operational dashboard covering upcoming hearings and open matters.",
    },
    {
      heading: "Platform",
      body: "JWT authentication with three enforced roles, server-side forced first-password change, inactive-user lockout, optimistic concurrency tokens on business records, and a field-level audit trail written by an EF Core interceptor — with import execution context attached so bulk-imported changes remain attributable.",
    },
  ],
  architecture: [
    ".NET 9 Clean Architecture (Domain → Application → Infrastructure → API) with MediatR for CQRS, FluentValidation, and a Result<T> pattern for explicit error flow rather than exception control.",
    "The Angular 19 frontend is standalone-component and signal-based, styled with Tailwind CSS 4, and consumes a typed API client generated from the OpenAPI contract — so a backend contract change surfaces as a compile error in the frontend rather than a runtime bug in front of the client.",
    "The system runs against PostgreSQL in development and SQL Server in production, deployed to the client's own Windows Server via IIS. CI builds, applies migrations to a fresh SQL Server instance, asserts there are no pending model changes, and runs the test suite before anything reaches the client host.",
  ],
  impact: [
    "The firm moved entirely off the legacy platform, eliminating a recurring per-user annual licence in exchange for a system it owns outright, source code included.",
    "Decades of valuation history migrated with zero data loss, validated through dry runs before each commit.",
    "The manual per-cycle data-shifting workflow was removed rather than automated — the model no longer requires it.",
    "Bulk maintenance that previously meant a full-register export now runs against a filtered subset with a change preview and full audit attribution.",
    "Live in daily production use by the client's team.",
  ],
  stackGroups: [
    { label: "Frontend", items: ["Angular 19", "TypeScript", "Tailwind CSS 4", "ng-openapi-gen"] },
    { label: "Backend", items: [".NET 9", "C#", "Clean Architecture", "MediatR (CQRS)", "FluentValidation", "EF Core", "Serilog", "SignalR", "EPPlus"] },
    { label: "Data", items: ["SQL Server", "PostgreSQL", "EF Core migrations"] },
    { label: "Infrastructure", items: ["IIS on Windows Server", "GitHub Actions CI"] },
    { label: "Security", items: ["JWT bearer auth", "Role-based access control", "ASP.NET Identity", "Audit interceptor"] },
  ],
  metrics: [
    { label: "Backend source", value: "~13,300 lines of C#" },
    { label: "Frontend source", value: "~12,200 lines of TS/HTML" },
    { label: "REST endpoints", value: "38 across 6 controllers" },
    { label: "Domain entities", value: "19" },
    { label: "Register query parameters", value: "~70" },
    { label: "Excel formats supported", value: "5, auto-detected" },
    { label: "Automated tests", value: "78 backend, 44 frontend" },
    { label: "Team size", value: "1" },
  ],
},
```

- [ ] **Step 2: Add the Ignacheck case study**

On the project with `slug: "ignacheck"`, add:

```ts
caseStudy: {
  role: "Lead engineer — architecture and rebuild",
  problem: [
    "Financial institutions have to evidence compliance against frameworks like ISO 27001 and SOC 2, and the manual version of that work means reading policy documents side by side with control requirements and recording the gaps by hand. It is slow, inconsistent between reviewers, and expensive to repeat each audit cycle.",
    "An existing Python MVP proved the concept but was not built to carry multiple institutional clients: no tenant isolation, no role model, and no ingestion pipeline capable of handling the document formats clients actually send.",
  ],
  built: [
    {
      heading: "Multi-tenant foundation",
      body: "A rebuild onto .NET 8 and Angular 17 with tenant isolation enforced at the data layer and strict role-based access control, so one financial institution's documents and findings are never reachable from another's session.",
    },
    {
      heading: "AI orchestration layer",
      body: "An orchestration layer that runs automated gap analysis of client documentation against regulatory framework controls, producing findings a human reviewer confirms rather than assembles from scratch.",
    },
    {
      heading: "Document ingestion pipeline",
      body: "A secure ingestion pipeline supporting PDF and DOCX parsing with OCR for semi-structured and scanned material, so the source documents institutions already hold can be used without re-keying.",
    },
  ],
  architecture: [
    "ASP.NET Core API on .NET 8 with an Angular 17 frontend, backed by PostgreSQL and deployed on AWS.",
    "Tenancy is a first-class concern rather than a filter applied at query sites, which keeps isolation guarantees in one place instead of spread across every endpoint.",
  ],
  impact: [
    "Replaces a manual, reviewer-dependent gap analysis process with a repeatable one.",
    "Currently in active development.",
  ],
  stackGroups: [
    { label: "Frontend", items: ["Angular 17", "TypeScript"] },
    { label: "Backend", items: [".NET 8", "C#", "ASP.NET Core"] },
    { label: "Data", items: ["PostgreSQL"] },
    { label: "AI", items: ["OpenAI API", "PDF/DOCX parsing", "OCR"] },
    { label: "Infrastructure", items: ["AWS"] },
  ],
  metrics: [],
},
```

- [ ] **Step 3: Add the DominionDesk Core case study**

On the project with `slug: "dominiondesk-core"`, add:

```ts
caseStudy: {
  role: "Sole developer — design, build, and deployment",
  problem: [
    "Most personal finance tools either track spending after the fact or plan budgets in the abstract, and few answer the question that actually matters month to month: after every fixed obligation and debit order has gone off, how much is genuinely left to spend?",
    "Capturing expenses is also the point where these tools fail in practice — typing in each receipt is friction enough that people stop doing it within a month.",
  ],
  built: [
    {
      heading: "Free cash flow and burn rate",
      body: "The dashboard leads with money actually available after obligations and expenses, alongside a burn-rate view of total monthly fixed costs, budget alerts as limits approach, and a cashflow timeline of upcoming payments and due dates.",
    },
    {
      heading: "AI receipt scanning",
      body: "Photograph a receipt and the Claude API extracts store name, date and total, then suggests a category — removing the manual entry step that normally kills adoption. Personalised insights surface observations about spending patterns on top of the same data.",
    },
    {
      heading: "Obligations and debt",
      body: "Recurring debit orders are tracked with provider, due date and payment history including adjustments, while debt balances and interest rates feed payoff progress visualisations and projections.",
    },
    {
      heading: "Income and multi-user",
      body: "Multiple income sources — salary, freelance, side hustle, rental — with recurring flags for accurate projections and ad-hoc extra income logging. Each user's financial data is private to them, with per-person budget limits for family members.",
    },
  ],
  architecture: [
    "Next.js 16 with the App Router and TypeScript, PostgreSQL accessed through Prisma, and NextAuth.js for authentication.",
    "Built mobile-first and installable as a Progressive Web App, since the receipt-capture flow is only useful if it works on the phone that has the camera.",
  ],
  impact: [
    "Live and in daily personal use at core.dominiondesk.com.",
    "Receipt capture reduced to photographing a receipt, which is the difference between a tool that gets used and one that gets abandoned.",
  ],
  stackGroups: [
    { label: "Frontend", items: ["Next.js 16", "React", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Recharts"] },
    { label: "Backend", items: ["Next.js API routes", "Prisma ORM", "NextAuth.js"] },
    { label: "Data", items: ["PostgreSQL"] },
    { label: "AI", items: ["Anthropic Claude API"] },
    { label: "Platform", items: ["PWA", "Vercel"] },
  ],
  metrics: [],
},
```

- [ ] **Step 4: Verify exactly three case studies exist**

Run:

```bash
npx tsc --noEmit && grep -c "caseStudy: {" app/data/projects.ts
```

Expected: no type errors, and a count of `3`.

- [ ] **Step 5: Build and stage**

Run: `npm run build`

Expected: succeeds. (Nothing renders the case studies yet — that is Task 8.)

```bash
git add app/data/projects.ts
git commit -m "content: add case studies for PVMS, Ignacheck, and DominionDesk Core"
```

---

### Task 8: Case study route

**Files:**
- Create: `app/work/[slug]/page.tsx`
- Modify: `app/sitemap.ts`

**Interfaces:**
- Consumes: `getProject`, `caseStudyProjects`, `Project` from `app/data/projects.ts`; `SITE_NAME` from `app/lib/site.ts`.
- Produces: static routes at `/work/<slug>/` for each case study.

- [ ] **Step 1: Create the case study page**

Create `app/work/[slug]/page.tsx`:

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProject, caseStudyProjects } from "../../data/projects";
import { SITE_NAME } from "../../lib/site";

export function generateStaticParams() {
  return caseStudyProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};

  const title = `${project.name} — ${SITE_NAME}`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}/` },
    openGraph: {
      title,
      description: project.description,
      url: `/work/${project.slug}/`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.description,
    },
  };
}

const MONO = { fontFamily: "var(--font-jetbrains), monospace" } as const;
const DISPLAY = { fontFamily: "var(--font-syne), sans-serif" } as const;

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = getProject(params.slug);
  if (!project?.caseStudy) notFound();

  const cs = project.caseStudy;

  return (
    <main className="relative min-h-screen">
      <div className="orb w-96 h-96 bg-accent/6 top-0 right-0" />

      <article className="max-w-4xl mx-auto px-6 pt-32 pb-24">
        <Link
          href="/#projects"
          className="font-mono text-xs text-muted hover:text-accent transition-colors"
          style={MONO}
        >
          ← Back to projects
        </Link>

        <header className="mt-10 mb-16">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="font-mono text-xs text-accent/50" style={MONO}>
              {project.number}
            </span>
            <span
              className="font-mono text-xs px-2.5 py-1 border text-accent border-accent/30 bg-accent/5"
              style={MONO}
            >
              {project.status}
            </span>
          </div>

          <h1
            className="font-display text-text mb-3"
            style={{
              ...DISPLAY,
              fontWeight: 800,
              fontSize: "clamp(34px, 6vw, 64px)",
              lineHeight: 1.05,
            }}
          >
            {project.name}
          </h1>
          <p className="font-body text-muted text-lg">{project.tagline}</p>

          <p className="font-mono text-xs text-accent/70 mt-6" style={MONO}>
            {cs.role}
          </p>

          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-green-400 hover:text-green-300 transition-colors mt-4"
              style={MONO}
            >
              ↗ View live
            </a>
          )}
        </header>

        <Section title="The problem">
          {cs.problem.map((p, i) => (
            <p key={i} className="font-body text-muted leading-relaxed mb-4">
              {p}
            </p>
          ))}
        </Section>

        <Section title="What I built">
          {cs.built.map((b) => (
            <div key={b.heading} className="mb-8">
              <h3
                className="font-display text-text text-lg mb-2"
                style={{ ...DISPLAY, fontWeight: 700 }}
              >
                {b.heading}
              </h3>
              <p className="font-body text-muted leading-relaxed">{b.body}</p>
            </div>
          ))}
        </Section>

        <Section title="Architecture">
          {cs.architecture.map((p, i) => (
            <p key={i} className="font-body text-muted leading-relaxed mb-4">
              {p}
            </p>
          ))}
        </Section>

        <Section title="Impact">
          <ul className="space-y-3">
            {cs.impact.map((item, i) => (
              <li
                key={i}
                className="flex gap-3 font-body text-muted leading-relaxed"
              >
                <span className="text-accent mt-1 flex-shrink-0">▸</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Tech stack">
          <div className="space-y-5">
            {cs.stackGroups.map((g) => (
              <div key={g.label}>
                <div
                  className="font-mono text-xs text-accent tracking-widest uppercase mb-2"
                  style={MONO}
                >
                  {g.label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs text-text/60 bg-dim px-2.5 py-1"
                      style={MONO}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {cs.metrics.length > 0 && (
          <Section title="By the numbers">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border border border-border">
              {cs.metrics.map((m) => (
                <div key={m.label} className="bg-surface p-5">
                  <dt
                    className="font-mono text-xs text-muted/60 uppercase tracking-widest mb-1"
                    style={MONO}
                  >
                    {m.label}
                  </dt>
                  <dd
                    className="font-display text-text text-xl"
                    style={{ ...DISPLAY, fontWeight: 700 }}
                  >
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Section>
        )}

        <div className="mt-20 pt-8 border-t border-border flex flex-wrap gap-4">
          <Link
            href="/#projects"
            className="font-display text-sm border border-border text-text px-6 py-3 hover:border-accent hover:text-accent transition-colors"
            style={DISPLAY}
          >
            ← All projects
          </Link>
          <a
            href="mailto:comfynyatsine@gmail.com"
            className="font-display text-sm bg-accent text-bg px-6 py-3 hover:bg-text transition-colors"
            style={{ ...DISPLAY, fontWeight: 700 }}
          >
            Get in touch →
          </a>
        </div>
      </article>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-16">
      <div className="flex items-center gap-3 mb-6">
        <h2
          className="font-mono text-xs text-accent tracking-widest uppercase"
          style={MONO}
        >
          {title}
        </h2>
        <span className="block flex-1 h-px bg-border" />
      </div>
      {children}
    </section>
  );
}
```

- [ ] **Step 2: Add case studies to the sitemap**

Replace the body of `app/sitemap.ts` with:

```ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";
import { caseStudyProjects } from "./data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...caseStudyProjects().map((p) => ({
      url: `${SITE_URL}/work/${p.slug}/`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
```

- [ ] **Step 3: Build and verify the three routes generate**

Run:

```bash
npm run build && ls out/work/
```

Expected: three directories — `dominiondesk-core`, `ignacheck`, `pvms`.

- [ ] **Step 4: Verify page content and per-page metadata**

Run:

```bash
grep -c "13,300" out/work/pvms/index.html && \
grep -o '<title>[^<]*</title>' out/work/pvms/index.html
```

Expected: count of `1`, and the title reads
`Property Valuation Management System — Comfort Nyatsine`.

- [ ] **Step 5: Verify the client name never leaked**

Run: `grep -ric "<client-name-pattern>" out/ | grep -v ":0" || echo "CLEAN"`

Expected: `CLEAN`

- [ ] **Step 6: Verify the sitemap picked up the case studies**

Run: `grep -c "/work/" out/sitemap.xml`

Expected: `3`

- [ ] **Step 7: Commit**

```bash
git add app/work app/sitemap.ts
git commit -m "feat: add statically generated case study pages at /work/[slug]"
```

---

### Task 9: Per-case-study Open Graph images

> **SUPERSEDED DURING EXECUTION.** The approach below does not build: on Next.js
> 14.2.5 with `output: "export"`, an `opengraph-image.tsx` inside a dynamic
> segment fails with *"missing generateStaticParams()"* even when that export is
> present, because Next's loader strips it first. This was reproduced directly.
> The route was instead converted into three static routes (`app/work/pvms/`,
> `app/work/ignacheck/`, `app/work/dominiondesk-core/`) sharing one
> `CaseStudyArticle` component, each with its own OG image. Public URLs are
> unchanged. See `.superpowers/sdd/.../task-9-brief.md` for what was actually built.

So a link to a specific case study previews with that project's name, not the generic card.

**Files:**
- Create: `app/work/[slug]/opengraph-image.tsx`

**Interfaces:**
- Consumes: `getProject`, `caseStudyProjects` from `app/data/projects.ts`.
- Produces: a PNG per case study route.

- [ ] **Step 1: Create the per-study OG image**

Create `app/work/[slug]/opengraph-image.tsx`:

```tsx
import { ImageResponse } from "next/og";
import { getProject, caseStudyProjects } from "../../data/projects";

export const alt = "Case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudyProjects().map((p) => ({ slug: p.slug }));
}

export default function Image({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  const name = project?.name ?? "Case study";
  const tagline = project?.tagline ?? "";
  const stack = project?.stack.slice(0, 5) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#080808",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "28px",
          }}
        >
          <div style={{ width: "48px", height: "3px", background: "#FF6B35" }} />
          <div
            style={{
              color: "#FF6B35",
              fontSize: "22px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            Case Study
          </div>
        </div>

        <div
          style={{
            color: "#F2EDE4",
            fontSize: name.length > 34 ? "62px" : "82px",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          {name}
        </div>

        <div
          style={{
            color: "#F2EDE4",
            opacity: 0.6,
            fontSize: "32px",
            marginTop: "20px",
          }}
        >
          {tagline}
        </div>

        <div style={{ display: "flex", gap: "14px", marginTop: "48px", flexWrap: "wrap" }}>
          {stack.map((t) => (
            <div
              key={t}
              style={{
                color: "#FF6B35",
                fontSize: "24px",
                border: "1px solid #FF6B3555",
                background: "#FF6B3510",
                padding: "8px 18px",
              }}
            >
              {t}
            </div>
          ))}
        </div>

        <div
          style={{
            color: "#F2EDE4",
            opacity: 0.45,
            fontSize: "26px",
            marginTop: "56px",
          }}
        >
          Comfort Nyatsine — Senior Full Stack Engineer
        </div>
      </div>
    ),
    size
  );
}
```

- [ ] **Step 2: Build and verify one PNG per case study**

Run:

```bash
npm run build && find out/work -iname "*opengraph*" -exec file {} \;
```

Expected: three entries, each reported as `PNG image data, 1200 x 630`.

- [ ] **Step 3: Verify the tag points at the right absolute URL**

Run: `grep -o 'og:image" content="[^"]*"' out/work/pvms/index.html`

Expected: contains `https://comfort-portfolio-one.vercel.app/work/pvms/opengraph-image`.

- [ ] **Step 4: Commit**

```bash
git add app/work/[slug]/opengraph-image.tsx
git commit -m "feat: add per-case-study Open Graph images"
```

---

### Task 10: Link the project cards to their case studies

**Files:**
- Modify: `app/sections/Projects.tsx`

**Interfaces:**
- Consumes: `projects` (already imported in Task 6); each item's optional `caseStudy` and `slug`.
- Produces: nothing importable.

- [ ] **Step 1: Import Link**

At the top of `app/sections/Projects.tsx`, below the existing imports:

```tsx
import Link from "next/link";
```

- [ ] **Step 2: Add a case study link to the featured card**

Inside the featured card, immediately after the closing `</div>` of the stack chip row
(the `flex flex-wrap gap-2` block), add:

```tsx
{projects[0].caseStudy && (
  <Link
    href={`/work/${projects[0].slug}/`}
    className="inline-flex items-center gap-2 font-display text-sm text-accent hover:text-text transition-colors mt-8"
    style={{ fontFamily: "var(--font-syne), sans-serif", fontWeight: 700 }}
  >
    Read case study →
  </Link>
)}
```

- [ ] **Step 3: Add a case study link to the grid cards**

In the grid card, replace the existing trailing `project.links.live && (...)` block with
a row containing both links so they sit side by side:

```tsx
<div className="flex flex-wrap items-center gap-4">
  {project.caseStudy && (
    <Link
      href={`/work/${project.slug}/`}
      className="inline-flex items-center gap-2 font-mono text-xs text-accent hover:text-text transition-colors"
      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
    >
      Read case study →
    </Link>
  )}
  {project.links.live && (
    <a
      href={project.links.live}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 font-mono text-xs text-green-400 hover:text-green-300 transition-colors"
      style={{ fontFamily: "var(--font-jetbrains), monospace" }}
    >
      ↗ View Live
    </a>
  )}
</div>
```

- [ ] **Step 4: Build and verify the links render**

Run:

```bash
npm run build && grep -c 'href="/work/' out/index.html
```

Expected: `3` — one per case study.

- [ ] **Step 5: Verify the links resolve to real files**

Run: `ls out/work/pvms/index.html out/work/ignacheck/index.html out/work/dominiondesk-core/index.html`

Expected: all three listed, no errors.

- [ ] **Step 6: Commit**

```bash
git add app/sections/Projects.tsx
git commit -m "feat: link project cards to their case studies"
```

---

### Task 11: Positioning refresh and accessibility cleanup

Corrects claims contradicted by the current project list, surfaces the compliance and
AI work, and closes the remaining a11y gaps.

**Files:**
- Modify: `app/sections/Hero.tsx`
- Modify: `app/sections/About.tsx`
- Modify: `app/components/Nav.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces: nothing importable.

- [ ] **Step 1: Update the typewriter roles**

In `app/sections/Hero.tsx`, replace the `roles` array (lines 4-10):

```tsx
const roles = [
  "Full Stack Engineer",
  ".NET Architect",
  "Compliance Platform Engineer",
  "AI Integration Engineer",
  "Angular Specialist",
  "Cloud Engineer",
];
```

- [ ] **Step 2: Lead the bio with regulated-industry work**

Replace the bio paragraph's inner content (currently "7 years engineering enterprise
systems across fintech, healthcare, and proptech…") with:

```tsx
7 years engineering enterprise systems for{" "}
<span className="text-text">compliance, fintech &amp; banking</span>.
Based in <span className="text-text">Johannesburg</span>, building with{" "}
<span className="text-text">.NET</span>,{" "}
<span className="text-text">Angular</span> &{" "}
<span className="text-text">microservices on AWS</span>.
```

- [ ] **Step 3: Correct the stats row**

In the stats array, replace `{ value: "4+", label: "Live SaaS Projects" }` with:

```tsx
{ value: "8", label: "Projects Shipped" },
```

The other three stats are supported by the CV and stay unchanged.

- [ ] **Step 4: Reframe the About third paragraph**

In `app/sections/About.tsx`, replace the third paragraph (currently "Currently at Luna
Software Solutions, I also build personal projects…") with:

```tsx
<p>
  Currently at{" "}
  <span className="text-text font-medium">Luna Software Solutions</span>, I work on a
  microservices compliance platform on the latest .NET — integrating Home Affairs,
  local and international company registries, and OpenSanctions to power AI-driven
  screening of companies and persons of interest — alongside a KYC platform upgrade
  for a tier-1 banking client. I also take on independent engagements, most recently
  delivering a property valuation system end to end for a 50-year-old valuation firm.
</p>
```

- [ ] **Step 5: Correct the AWS certification tag**

In the same file, the tags array currently reads `"AWS Cloud Practitioner"`. The
updated CV lists the certification as completed in January 2026, so change it to:

```tsx
{["Johannesburg, ZA", "AWS Certified Cloud Practitioner", "Open to Remote"].map((tag) => (
```

- [ ] **Step 6: Add the missing ARIA attributes to the mobile menu**

In `app/components/Nav.tsx`, on the hamburger `<button>`, add `aria-expanded` and
`aria-controls` alongside the existing `aria-label`:

```tsx
<button
  className="md:hidden flex flex-col gap-1.5"
  onClick={() => setMenuOpen(!menuOpen)}
  aria-label="Toggle menu"
  aria-expanded={menuOpen}
  aria-controls="mobile-menu"
>
```

And give the mobile menu wrapper `<div>` the matching id:

```tsx
<div
  id="mobile-menu"
  className={`md:hidden absolute top-full left-0 right-0 bg-bg border-b border-border transition-all duration-300 ${
```

- [ ] **Step 7: Build and verify the stale claims are gone**

Run:

```bash
npm run build && grep -c "Live SaaS Projects" out/index.html
```

Expected: `0`

Then confirm the new positioning landed:

```bash
grep -c "OpenSanctions" out/index.html && \
grep -c "aria-expanded" out/index.html
```

Expected: both `1` or greater.

- [ ] **Step 8: Final full verification**

Run:

```bash
npm run build && \
echo "--- routes ---" && ls out/work/ && \
echo "--- og images ---" && find out -iname "*opengraph*" | wc -l && \
echo "--- google fonts leaks ---" && grep -r "fonts.googleapis.com" out/ | wc -l && \
echo "--- grain keyframe ---" && grep -c "keyframes grain" out/_next/static/css/*.css && \
echo "--- client name leak ---" && (grep -ric "<client-name-pattern>" out/ | grep -v ":0" || echo "CLEAN")
```

Expected: three route directories; `4` OG images (one site-wide + three case studies);
`0` Google Fonts references; `1` grain keyframe; `CLEAN`.

- [ ] **Step 9: Commit**

```bash
git add app/sections/Hero.tsx app/sections/About.tsx app/components/Nav.tsx
git commit -m "feat: lead positioning with compliance/AI work, correct stats, add menu ARIA state"
```

---

## Post-implementation manual checks

These cannot be verified from the command line and should be done by the user after deploy:

1. Paste `https://comfort-portfolio-one.vercel.app` into LinkedIn's post composer and
   confirm the preview card renders with the orange-accented image.
2. Do the same with `https://comfort-portfolio-one.vercel.app/work/pvms/`.
3. Open the site on a phone and confirm no custom cursor appears and all cards are tappable.
4. Enable "Reduce motion" in OS accessibility settings, reload, and confirm the marquee
   is static and all sections are readable.
