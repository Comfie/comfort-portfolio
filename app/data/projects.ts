import { leadershipProjects } from "./leadership-projects";

export type ProjectStatus =
  | "Live"
  | "In Development"
  | "In Production"
  | "Beta"
  | "Personal Project"
  | "Delivered";

export type ProjectLinks = {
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
  ...leadershipProjects,
  {
    slug: "ignacheck",
    name: "Ignacheck",
    tagline: "AI compliance and customer trust",
    description:
      "Leading the rebuild of a Python prototype into a multi-tenant compliance platform. It drafts security questionnaire responses from tenant documents, attaches evidence and routes answers for human review.",
    stack: [".NET 8", "Angular 17", "PostgreSQL", "pgvector", "OpenAI API", "Anthropic API"],
    status: "In Development",
    highlight: true,
    links: {},
    caseStudy: {
      role: "Technical lead on the rebuild",
      problem: [
        "Compliance teams answer recurring security questions by searching policies and audit evidence, then translating that material into customer-specific responses. A Python prototype showed the potential for automation. The rebuild needed tenant isolation, role-based access and a review workflow.",
      ],
      built: [
        {
          heading: "Secure document ingestion",
          body: "The platform parses documents, including scanned material where OCR is needed, then chunks and embeds their text for semantic search.",
        },
        {
          heading: "Evidence-linked questionnaire drafts",
          body: "The workflow imports XLSX, DOCX, PDF and CSV questionnaires. For each question it retrieves relevant tenant-scoped passages, drafts an answer with supporting evidence and routes it for human review, assignment and export.",
        },
        {
          heading: "A roadmap for customer trust",
          body: "I completed a feasibility assessment and planned five milestones for approved knowledge sources, filling customers' original files, durable background processing and release approvals. The assessment also identified where evidence should be narrowed to citations that directly support an answer.",
        },
      ],
      architecture: [
        "The rebuild uses .NET 8 and Angular 17, with Clean Architecture, CQRS and role-based access control. PostgreSQL stores application data and pgvector embeddings, so tenant scope can be enforced in the retrieval query.",
        "Keeping vectors in PostgreSQL simplifies operations and preserves a single backup boundary. Reviewers make approval decisions because a model's confidence score does not establish correctness.",
      ],
      impact: [
        "The questionnaire workflow can generate reviewable drafts from existing documents across four file formats.",
        "The backend suite included 410 unit tests at the feasibility assessment.",
      ],
      stackGroups: [
        { label: "Application", items: [".NET 8", "Angular 17", "Hangfire", "SignalR"] },
        { label: "Retrieval and AI", items: ["PostgreSQL", "pgvector", "OpenAI API", "Anthropic API"] },
        { label: "Infrastructure", items: ["AWS"] },
      ],
      metrics: [{ label: "Backend unit tests at assessment", value: "410" }],
    },
  },
  {
    slug: "pvms",
    name: "Property Valuation Management System",
    tagline: "Commercial property valuation",
    description:
      "Independently replaced a valuation firm's legacy platform. Moved the full register with zero data loss, introduced a year-based model and removed manual reshuffling between valuation cycles. The platform now holds 12,000+ properties.",
    stack: ["Angular 19", ".NET 9", "SQL Server", "SignalR", "Clean Architecture", "CQRS"],
    status: "In Production",
    highlight: true,
    links: { live: "https://app.bvwt.co.za" },
    caseStudy: {
      role: "Sole engineer from scoping to production",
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
          body: "The highest-risk subsystem, and the one that made migration off the legacy platform possible. I mapped more than 400 legacy fields into a normalised schema. The pipeline auto-detects and normalises five Excel workbook formats. Around it: dry-run validation, staged rows persisted per job, per-row failure capture with reasons, profile-scoped duplicate detection, a job history log, and live progress streamed to the browser over SignalR. Culture is pinned to en-ZA and currency-formatted cells are recovered rather than discarded — both hard-won fidelity fixes now locked behind tests.",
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
        { label: "Properties on the platform", value: "12,000+" },
        { label: "Register query parameters", value: "~70" },
        { label: "Excel formats supported", value: "5, auto-detected" },
        { label: "Automated tests", value: "78 backend, 44 frontend" },
      ],
    },
  },
  {
    slug: "dominiondesk",
    name: "DominionDesk",
    tagline: "Rental property management SaaS",
    description:
      "Built a rental CRM for South African landlords and agencies. Its bank-statement reconciliation matches incoming EFT payments to tenants and surfaces partial payments and overdue balances.",
    stack: ["Next.js 16", "React 19", "PostgreSQL", "Prisma", "NextAuth", "PayFast"],
    status: "Beta",
    highlight: true,
    links: { live: "https://dominiondesk.com/" },
    caseStudy: {
      role: "Sole engineer",
      problem: [
        "Landlords and agencies can track leases and invoices in a CRM, but they still need to work through bank statements to tell who paid, which payments are partial and what is overdue.",
      ],
      built: [
        {
          heading: "Rental operations",
          body: "I built property, tenant and lease management, invoicing with per-tenant payment references, rent reminders, maintenance and document tracking, reporting and a tenant portal.",
        },
        {
          heading: "Bank-statement reconciliation",
          body: "The importer reads CSV statements from eight South African banks. It matches EFT payments to tenants using payment reference, amount and surname, and tracks arrears by age alongside partial payments.",
        },
      ],
      architecture: [
        "I built the product with Next.js, React and TypeScript, using PostgreSQL and Prisma for persistence and NextAuth for authentication.",
        "CSV upload supports multiple banks without collecting online banking credentials. The trade-off is that users have to supply a statement each time they reconcile.",
      ],
      impact: [
        "The product is in beta for South African landlords, property managers and rental agencies.",
        "Users can view matched incoming payments and see which rental balances need follow-up.",
      ],
      stackGroups: [
        { label: "Application", items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"] },
        { label: "Data and integrations", items: ["PostgreSQL", "Prisma", "NextAuth", "PayFast"] },
      ],
      metrics: [{ label: "South African bank CSV formats supported", value: "8" }],
    },
  },
  {
    slug: "dominiondesk-core",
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
    slug: "sansa-water-quality",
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
    slug: "melcrochet",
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
export const CASE_STUDY_SLUGS = ["regtech-platform", "erp-ecommerce", "ignacheck", "pvms", "dominiondesk", "dominiondesk-core"] as const;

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
