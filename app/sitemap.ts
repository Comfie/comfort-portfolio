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
