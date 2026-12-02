import { EMAIL } from "../lib/site";

const engagements = [
  {
    title: "Collaborations",
    description: "Partner with me on a new product, a prototype or a technical initiative that needs hands-on engineering.",
  },
  {
    title: "Part-time & contract work",
    description: "Bring me in for ongoing engineering support, a defined feature or a focused consulting engagement.",
  },
  {
    title: "Urgent projects",
    description: "Get help with a production issue, a blocked release or a delivery deadline that needs extra engineering capacity.",
  },
];

export default function Availability() {
  return (
    <section id="work-with-me" className="section availability" aria-labelledby="availability-title">
      <div className="shell">
        <header className="section-heading availability-heading">
          <div>
            <h2 id="availability-title">Work with me</h2>
            <p className="section-intro">
              I’m open to working with founders, teams and fellow engineers. Share what you’re building, where you need help and your timeline.
            </p>
          </div>
          <a
            className="button brief-link"
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry")}`}
          >
            Send a project brief <span aria-hidden="true">↗</span>
          </a>
        </header>
        <ul className="availability-list" data-reveal>
          {engagements.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
