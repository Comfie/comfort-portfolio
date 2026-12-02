import Link from "next/link";
import type { Project } from "../data/projects";
import Nav from "./Nav";
import Footer from "./Footer";

export default function CaseStudyArticle({ project }: { project: Project }) {
  const study = project.caseStudy;
  if (!study) return null;

  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="shell case-study">
        <article>
          <Link href="/#projects" className="article-back">← Back to work</Link>
          <header className="study-header">
            <p className="project-context">{project.tagline} / {project.status}</p>
            <h1>{project.name}</h1>
            <p className="study-deck">{project.description}</p>
            <p className="study-role">{study.role}</p>
            {project.links.live && (
              <div className="project-actions">
                <a href={project.links.live}>Visit site <span aria-hidden="true">↗</span></a>
              </div>
            )}
          </header>
          {study.metrics.length > 0 && (
            <dl className="study-metrics">
              {study.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="study-content">
            <div>
              <section className="study-section">
                <h2>The problem</h2>
                {study.problem.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
              <section className="study-section">
                <h2>What I built</h2>
                {study.built.map((item) => (
                  <div key={item.heading} className="study-item">
                    <h3>{item.heading}</h3>
                    <p>{item.body}</p>
                  </div>
                ))}
              </section>
              <section className="study-section">
                <h2>Architecture and trade-offs</h2>
                {study.architecture.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
              <section className="study-section">
                <h2>Outcome</h2>
                <ul>{study.impact.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            </div>
            <aside className="study-stack" aria-labelledby="stack-title">
              <h2 id="stack-title">Tech stack</h2>
              <dl>
                {study.stackGroups.map((group) => (
                  <div key={group.label}>
                    <dt>{group.label}</dt>
                    <dd>{group.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
          <div className="study-footer">
            <Link href="/#projects" className="article-back">← All work</Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
