import type { Metadata } from "next";
import { ImageResponse } from "next/og";
import { getProject } from "../data/projects";
import { SITE_NAME } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };

export function caseStudyMetadata(slug: string): Metadata {
  const project = getProject(slug);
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

export function caseStudyOgImage(slug: string) {
  const project = getProject(slug);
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
          background: "#102336",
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
          <div style={{ width: "48px", height: "3px", background: "#D6F590" }} />
          <div
            style={{
              color: "#D6F590",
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
            color: "#FFFFFF",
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
            color: "#FFFFFF",
            opacity: 0.6,
            fontSize: "32px",
            marginTop: "20px",
          }}
        >
          {tagline}
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            marginTop: "48px",
            flexWrap: "wrap",
          }}
        >
          {stack.map((t) => (
            <div
              key={t}
              style={{
                color: "#D6F590",
                fontSize: "24px",
                border: "1px solid #D6F59055",
                background: "#D6F59010",
                padding: "8px 18px",
              }}
            >
              {t}
            </div>
          ))}
        </div>

        <div
          style={{
            color: "#FFFFFF",
            opacity: 0.45,
            fontSize: "26px",
            marginTop: "56px",
          }}
        >
          Comfort Nyatsine — Senior Full Stack Engineer
        </div>
      </div>
    ),
    OG_SIZE
  );
}
