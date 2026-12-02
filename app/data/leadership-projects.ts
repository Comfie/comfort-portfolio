import type { Project } from "./projects";

export const leadershipProjects: Project[] = [
  {
    slug: "regtech-platform",
    name: "KYC/AML RegTech platform",
    tagline: "RegTech SaaS",
    description:
      "Led CRM, client onboarding and frontend modernisation for a multi-tenant screening platform. Reduced its initial Angular bundle from 10.4 MB to 3.8 MB and led the investigation into stalled screening requests.",
    stack: [".NET 10", "Angular", "MassTransit", "RabbitMQ", "PostgreSQL", "AWS ECS"],
    status: "In Production",
    highlight: true,
    links: {},
    caseStudy: {
      role: "Workstream lead at Luna Software Solutions",
      problem: [
        "The platform screens people and companies against politically exposed person, sanctions and adverse-media sources. As it grew, the frontend loaded too much code up front, tenants needed configurable screening during the CRM lifecycle, and some third-party screening requests stalled.",
      ],
      built: [
        {
          heading: "A smaller Angular entry point",
          body: "I split features into lazy-loaded modules and standalone components, removed unused dependencies, and upgraded Angular from 18 to 22 in reviewable stages. I established a test baseline with Vitest and Playwright, using API mocks generated from OpenAPI schemas.",
        },
        {
          heading: "Tenant-configurable CRM and onboarding",
          body: "I led the CRM workstream through deployment and built a trigger engine that starts screening when a tenant's configured sales stage is reached. I also led the staged port of an onboarding flow builder, applicant portal and tenant branding controls.",
        },
        {
          heading: "Screening incident investigation",
          body: "I matched broker fault timestamps against a client test run and traced the stalled work to several messaging faults. I led fixes to retry ordering and message routing, then replayed client requests to verify the recovery.",
        },
      ],
      architecture: [
        "ASP.NET Core microservices use PostgreSQL and MassTransit over RabbitMQ, with AWS ECS and OpenTofu for deployment and infrastructure.",
        "Screening runs asynchronously so a slow provider call does not hold up a CRM stage change. The consumer records each run and handles redelivery idempotently. The trade-off is that the screening outcome arrives after the stage change, so its status needs to be visible to users.",
      ],
      impact: [
        "The production build’s initial Angular bundle fell from 10.4 MB to 3.8 MB, and root-module declarations fell from 229 to 36.",
        "Established a baseline of 169 Vitest unit tests and 128 Playwright end-to-end tests.",
        "Tenants can configure when screening starts during the CRM lifecycle, and applicants can use a branded onboarding portal.",
      ],
      stackGroups: [
        { label: "Frontend", items: ["Angular", "TypeScript", "Vitest", "Playwright"] },
        { label: "Backend", items: [".NET 10", "MediatR", "MassTransit", "RabbitMQ"] },
        { label: "Data and infrastructure", items: ["PostgreSQL", "AWS ECS", "OpenTofu"] },
      ],
      metrics: [
        { label: "Initial Angular bundle", value: "10.4 MB → 3.8 MB" },
        { label: "Root-module declarations", value: "229 → 36" },
        { label: "Playwright end-to-end tests", value: "128" },
      ],
    },
  },
  {
    slug: "erp-ecommerce",
    name: "ERP back office & e-commerce",
    tagline: "Electronic components distribution",
    description:
      "Took ownership of an inherited ERP and a 3.7 million-product storefront. Built approval-gated releases with origin health checks and automatic rollback, then diagnosed and fixed an outage hidden by CDN caching.",
    stack: [".NET", "SQL Server", "Azure DevOps", "IIS", "nopCommerce"],
    status: "In Production",
    highlight: true,
    links: {},
    caseStudy: {
      role: "Lead engineer and release owner at Luna Software Solutions",
      problem: [
        "An electronic-components distributor relied on an inherited back office for purchasing, receiving, stock and invoicing. Storefront releases were manual, and the availability check went through the CDN, which could serve cached pages while the application server was down.",
      ],
      built: [
        {
          heading: "Approval-gated releases",
          body: "I built an Azure DevOps pipeline that previews changes, asks for approval, backs up the IIS deployment, checks the origin directly and rolls back automatically if the health check fails. I rehearsed it on a separate IIS site before production.",
        },
        {
          heading: "Outage investigation and recovery",
          body: "The origin check exposed a 45-hour outage. I correlated the application log with Windows events, traced the failure to a plugin file lock during an IIS recycle, restored service and verified the code fix through a subsequent restart.",
        },
        {
          heading: "Purchasing and inventory integrity",
          body: "I changed purchase-order receipt totals to be recalculated from the underlying receipts so retries could not inflate quantities. I added optimistic concurrency to stop competing pick-slip updates from silently overwriting one another.",
        },
      ],
      architecture: [
        "The back office uses ASP.NET Core MVC, Vue and SQL Server, with Hangfire and SignalR for long-running operations. The storefront runs on nopCommerce and IIS.",
        "The release pipeline defaults to adding and updating files so it preserves plugins managed outside the repository. That makes intentional deletions a separate review decision. On a single IIS host, backups and automated rollback offered a practical recovery path.",
      ],
      impact: [
        "The first failed production deployment rolled back automatically. I used that failure to improve copy-step error reporting and process shutdown checks.",
        "Direct origin checks surfaced a 45-hour outage that public-page monitoring had missed.",
        "I turned recurring production issues into a phased modernisation roadmap covering release safety, reliability and the move to .NET 10.",
      ],
      stackGroups: [
        { label: "Back office", items: ["ASP.NET Core MVC", "Vue", "SQL Server", "Hangfire", "SignalR"] },
        { label: "Commerce and deployment", items: ["nopCommerce", "Azure DevOps", "IIS"] },
        { label: "Integrations", items: ["Sage Evolution", "X12 EDI over SFTP", "Supplier APIs"] },
      ],
      metrics: [
        { label: "Products in the storefront catalogue", value: "3.7 million" },
        { label: "Origin outage uncovered", value: "45 hours" },
      ],
    },
  },
];
