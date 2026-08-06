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

export function caseStudyProjects(): Project[] {
  return projects.filter((p) => p.caseStudy);
}
