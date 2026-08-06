# Comfort Nyatsine — Portfolio Website

A high-end, editorial-style portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🌐 Deploy to Vercel (Recommended — Free)

### Option 1: GitHub + Vercel (Best)

1. Push this project to a GitHub repo
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **New Project** → import your repo
4. Leave all settings as default → click **Deploy**
5. Your site is live at `your-repo-name.vercel.app`

To add a custom domain (e.g. `comfortnyatsine.dev`):
- Go to Vercel Dashboard → your project → Settings → Domains
- Add your domain and follow DNS instructions

### Option 2: CLI Deploy

```bash
npm install -g vercel
vercel
```

---

## 🏗️ Project Structure

```
comfort-portfolio/
├── app/
│   ├── components/
│   │   ├── Cursor.tsx              # Custom cursor
│   │   ├── Nav.tsx                 # Fixed navigation
│   │   ├── Footer.tsx              # Footer
│   │   └── CaseStudyArticle.tsx    # Shared case-study page layout
│   ├── sections/
│   │   ├── Hero.tsx          # Full-screen hero + typewriter
│   │   ├── About.tsx         # Bio + info card
│   │   ├── TechStack.tsx     # Skills grid + marquee
│   │   ├── Experience.tsx    # Vertical timeline
│   │   ├── Projects.tsx      # Project cards
│   │   └── Contact.tsx       # Contact CTA
│   ├── data/
│   │   └── projects.ts       # Project + case-study content and types
│   ├── lib/
│   │   └── case-study.tsx    # Shared case-study metadata/OG helpers
│   ├── work/
│   │   ├── ignacheck/             # Hand-written case-study route
│   │   ├── dominiondesk-core/     # Hand-written case-study route
│   │   └── pvms/                  # Hand-written case-study route
│   ├── globals.css           # Global styles + animations
│   ├── layout.tsx            # Root layout + metadata
│   ├── page.tsx              # Main page
│   ├── sitemap.ts            # Generated sitemap (includes case studies)
│   ├── robots.ts             # Generated robots.txt
│   ├── icon.tsx               # Generated favicon
│   └── opengraph-image.tsx   # Generated OG image (home page)
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#080808` |
| Surface | `#111111` |
| Accent | `#FF6B35` (vibrant orange) |
| Text | `#F2EDE4` (warm off-white) |
| Muted | `#666666` |
| Display Font | Syne (self-hosted via `next/font`) |
| Body Font | DM Sans (self-hosted via `next/font`) |
| Mono Font | JetBrains Mono (self-hosted via `next/font`) |

---

## ✏️ Customising Content

Most content is hardcoded in the section files for simplicity. To update:

- **Personal info / bio** → `app/sections/About.tsx`
- **Work experience** → `app/sections/Experience.tsx`
- **Projects** → `app/data/projects.ts`
- **Tech stack** → `app/sections/TechStack.tsx`
- **Stats** → `app/sections/Hero.tsx` (the stats grid at the bottom)

---

## 📖 Case Studies

Project data — including the optional in-depth case study for a project — lives
in `app/data/projects.ts`. A project gets a "Read case study" link and a
sitemap entry whenever its `caseStudy` field is set.

The case-study pages themselves are hand-written route directories under
`app/work/<slug>/` (e.g. `app/work/pvms/page.tsx`), not a dynamic route —
that changed to work around a Next.js bug. Because of that, **adding a
`caseStudy` block to a project also requires creating its
`app/work/<slug>/` directory**, and adding the slug to `CASE_STUDY_SLUGS` in
`app/data/projects.ts`. Skipping either step means the project card and
sitemap will link to a page that doesn't exist — `caseStudyProjects()`
throws a build-time error naming the offending slug if this drifts, so the
build fails loudly instead of shipping a silent 404.

---

## 📦 Next Steps / Optional Enhancements

- [x] Add a downloadable PDF CV link (`/public/Comfort_Nyatsine_CV.pdf`) — Download CV button added to Hero CTA
- [ ] Add project screenshots/mockups to the project cards
- [ ] Connect the contact form to Resend or Formspree
- [ ] Set up Google Analytics or Plausible
- [ ] Add a custom domain
