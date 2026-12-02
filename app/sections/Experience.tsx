const roles = [
  {
    title: "Senior Full Stack Developer",
    employer: "Luna Software Solutions",
    period: "Aug 2020 – Present",
    description:
      "Lead engineer and release owner for an ERP back office and e-commerce platform. On a multi-tenant RegTech platform, I lead the CRM, onboarding and frontend modernisation workstreams. I also build digital account-opening, escalation and risk-assessment workflows for a South African bank.",
  },
  {
    title: "Software Developer",
    employer: "SB Software",
    period: "Feb 2020 – Jul 2020",
    description:
      "Built a customer self-service portal and integrated PayFast payments and Firebase.",
  },
  {
    title: "Junior Software Developer",
    employer: "SpectrumITS",
    period: "Jan 2018 – Jan 2020",
    description:
      "Built and maintained C# and SQL Server business applications, from stored procedures and testing through to end-user training.",
  },
];

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="shell section-columns">
        <div>
          <h2 id="experience-title">Experience</h2>
          <p className="section-intro">From application development to technical direction and production ownership.</p>
        </div>
        <ol className="experience-list">
          {roles.map((role) => (
            <li key={role.employer}>
              <p className="period">{role.period}</p>
              <h3>{role.title}</h3>
              <p className="employer">{role.employer}</p>
              <p>{role.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
