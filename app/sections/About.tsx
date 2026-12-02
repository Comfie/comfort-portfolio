const focusAreas = [
  { title: "Application architecture", detail: "C#, ASP.NET Core, Angular, TypeScript, SQL Server and PostgreSQL" },
  { title: "Distributed systems and delivery", detail: "MassTransit, RabbitMQ, AWS ECS, OpenTofu and Azure DevOps" },
  { title: "Applied AI", detail: "Document extraction, pgvector retrieval, evidence-linked answers and human review" },
  { title: "Product engineering", detail: "Next.js, React, Prisma, Playwright and OpenAPI" },
];

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="shell section-columns">
        <div>
          <h2 id="about-title">How I work</h2>
          <p className="section-intro">
            I write design specs and phase changes so teams can review and ship them in steps.
            I stay close to production through incident response and runbooks, and mentor developers
            through code review and pairing.
          </p>
          <ul className="credentials">
            <li>AWS Certified Cloud Practitioner <span>2026</span></li>
            <li>BSc Honours, Computer Information Systems <span>Midlands State University</span></li>
          </ul>
        </div>
        <dl id="stack" className="focus-list">
          {focusAreas.map((area) => (
            <div key={area.title}>
              <dt>{area.title}</dt>
              <dd>{area.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
