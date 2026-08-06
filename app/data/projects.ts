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
  {
    slug: "ignacheck",
    number: "01",
    name: "Ignacheck",
    tagline: "AI-Powered Compliance Audit Platform",
    description:
      "Leading a strategic rebuild of a Python MVP into an enterprise-grade SaaS platform for financial institutions. Features multi-tenant architecture with strict RBAC, an AI orchestration layer for automated gap analysis against ISO 27001 and SOC 2, and a secure document ingestion pipeline with PDF/DOCX parsing and OCR.",
    stack: [".NET 8", "Angular 17", "PostgreSQL", "OpenAI API", "AWS", "Multi-tenancy"],
    status: "In Development",
    highlight: true,
    links: { github: "https://github.com/comfie" },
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
  },
  {
    slug: "dominiondesk",
    number: "02",
    name: "DominionDesk",
    tagline: "Property Management CRM",
    description:
      "A comprehensive CRM for property managers, streamlining tenant tracking, lease administration, and property oversight. Built with Next.js for SSR performance. Designed from personal experience with SA property market pain points around dual rental/Airbnb management and calendar sync.",
    stack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS"],
    status: "Personal Project",
    highlight: true,
    links: { github: "https://github.com/comfie", live: "https://dominiondesk.com/" },
  },
  {
    slug: "dominiondesk-core",
    number: "03",
    name: "DominionDesk Core",
    tagline: "AI-Powered Personal Finance Dashboard",
    description:
      "A mobile-first personal finance dashboard covering expense tracking, recurring obligations, debt payoff progress, and multiple income sources. Features an AI receipt scanner that extracts store, date, and totals from a photo, personalized AI spending insights, a free cash flow calculator, and PWA support for home-screen installation. Built with Next.js 16, Prisma, and the Anthropic Claude API.",
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js", "Anthropic Claude API"],
    status: "Personal Project",
    highlight: false,
    links: { live: "https://core.dominiondesk.com/" },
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
  },
  {
    slug: "jadde-apartments",
    number: "04",
    name: "Jadde Apartments",
    tagline: "Self-Catering Accommodation Booking Platform",
    description:
      "A modern property listing and booking website for an exclusive self-catering complex in Chartwell, Fourways. Features apartment showcase pages with pricing, detailed unit descriptions, location mapping, and a contact/enquiry flow. Built with Next.js for fast SSR performance and deployed on Vercel.",
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    status: "Live",
    highlight: false,
    links: { live: "https://jadde-apartments.vercel.app/" },
  },
  {
    slug: "hello-doctor",
    number: "05",
    name: "Hello Doctor",
    tagline: "Healthcare Management System",
    description:
      "A comprehensive healthcare platform with a RESTful .NET Core API featuring role-based authentication and custom claims for healthcare providers. Includes a cross-platform Flutter mobile app with offline-first architecture and real-time push notifications, and a full Angular web dashboard.",
    stack: [".NET Core", "Angular 19", "Flutter", "Firebase", "SQL Server"],
    status: "Personal Project",
    highlight: false,
    links: { github: "https://github.com/comfie" },
  },
  {
    slug: "sansa-water-quality",
    number: "06",
    name: "Water Quality Analysis (SANSA)",
    tagline: "GIS-Based Environmental Data Platform",
    description:
      "Built for the South African National Space Agency. Implements GIS-based data visualization with Esri ArcGIS Maps integration and GeoJSON layer management. Features multi-month temporal data analysis with advanced state management using RxJS observables.",
    stack: ["Angular 17+", "TypeScript", "Esri ArcGIS", "RxJS", "GeoJSON"],
    status: "Delivered",
    highlight: false,
    links: {},
  },
  {
    slug: "pvms",
    number: "07",
    name: "Property Valuation Management System",
    tagline: "Purpose-Built Valuation Database & Import Platform",
    description:
      "Built for a Johannesburg-based commercial property valuation firm with a 50-year history, replacing their SaaS-based property database. Features a normalised, year-based valuation model, a ~70-parameter advanced search over the property register, a five-format Excel import engine with dry-run validation and live SignalR progress, role-based access control, and a field-level audit trail. Designed, built, and deployed solo to the client's own Windows Server.",
    stack: ["Angular 19", ".NET 9", "SQL Server", "SignalR", "Clean Architecture", "CQRS"],
    status: "Delivered",
    highlight: false,
    links: { live: "https://app.bvwt.co.za" },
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
  },
  {
    slug: "melcrochet",
    number: "08",
    name: "MelCrochet",
    tagline: "Handmade Crochet E-Commerce Storefront",
    description:
      "A custom storefront and admin platform built for a handmade crochet business. Features a product catalogue with image galleries, and an admin dashboard for uploading and managing products, images, and inventory without touching code. Built full-stack with Next.js and a PostgreSQL backend, deployed live at melcrochet.co.za.",
    stack: ["Next.js", "React", "PostgreSQL", "Tailwind CSS"],
    status: "Live",
    highlight: false,
    links: { live: "https://melcrochet.co.za" },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/**
 * Slugs that have a hand-written route directory at `app/work/<slug>/`.
 * Adding a `caseStudy` to a project ALSO requires creating that directory —
 * otherwise its card link and sitemap entry both 404. This list is the guard.
 */
export const CASE_STUDY_SLUGS = ["ignacheck", "dominiondesk-core", "pvms"] as const;

export function caseStudyProjects(): Project[] {
  const withCaseStudy = projects.filter((p) => p.caseStudy);

  const missingRoute = withCaseStudy
    .map((p) => p.slug)
    .filter((slug) => !CASE_STUDY_SLUGS.includes(slug as (typeof CASE_STUDY_SLUGS)[number]));

  if (missingRoute.length > 0) {
    throw new Error(
      `Project(s) [${missingRoute.join(", ")}] have a caseStudy but no route directory. ` +
        `Create app/work/<slug>/page.tsx and add the slug to CASE_STUDY_SLUGS in app/data/projects.ts.`
    );
  }

  return withCaseStudy;
}
