import Link from "next/link";
import { projects, type Project } from "../data/projects";
import FeaturedWork from "../components/FeaturedWork";

export default function Projects() {
  const selected = projects.filter((project) => project.highlight);
  const additional = projects.filter((project) => !project.highlight);

  return (
    <section id="projects" className="section work" aria-labelledby="work-title">
      <div className="shell">
        <header className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <p className="section-intro">The systems I led, the decisions I made and what changed in production.</p>
        </header>
        <FeaturedWork projects={selected.map(({ slug, name }) => ({ slug, name }))}>
          {selected.map((project) => {
            const metric = project.caseStudy?.metrics[0];

            return (
              <article key={project.slug} className="featured-preview">
                <div>
                  <p className="project-context">{project.tagline}</p>
                  <h3>{project.name}</h3>
                  <p className="project-role">{project.caseStudy?.role}</p>
                </div>
                {metric && (
                  <dl className="featured-metric">
                    <div>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  </dl>
                )}
                <p className="work-summary">{project.description}</p>
                <ul className="featured-stack" aria-label="Key technologies">
                  {project.stack.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
                </ul>
                <ProjectActions project={project} />
              </article>
            );
          })}
        </FeaturedWork>
        <h3 className="additional-title">More projects</h3>
        <div className="additional-grid">
          {additional.map((project) => (
            <article key={project.slug} className="project-card">
              <div>
                <p className="project-context">{project.status}</p>
                <h4>{project.name}</h4>
                <p>{project.description}</p>
              </div>
              <ProjectActions project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectActions({ project }: { project: Project }) {
  if (!project.caseStudy && !project.links.live) return null;

  return (
    <div className="project-actions">
      {project.caseStudy && (
        <Link href={`/work/${project.slug}/`} aria-label={`Read case study: ${project.name}`}>
          Read case study <span aria-hidden="true">↗</span>
        </Link>
      )}
      {project.links.live && (
        <a href={project.links.live} aria-label={`Visit ${project.name}`}>
          Visit site <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}
