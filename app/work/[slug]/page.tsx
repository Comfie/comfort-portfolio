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
