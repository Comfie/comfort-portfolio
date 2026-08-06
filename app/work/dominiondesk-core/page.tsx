import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyArticle from "../../components/CaseStudyArticle";
import { getProject } from "../../data/projects";
import { caseStudyMetadata } from "../../lib/case-study";

const SLUG = "dominiondesk-core";

export const metadata: Metadata = caseStudyMetadata(SLUG);

export default function Page() {
  const project = getProject(SLUG);
  if (!project?.caseStudy) notFound();
  return <CaseStudyArticle project={project} />;
}
