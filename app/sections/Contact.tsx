import { CV_URL, EMAIL, LINKEDIN_URL } from "../lib/site";

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="shell section-columns contact-layout">
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p className="section-intro">I’m open to senior engineering roles, technical lead opportunities and consulting.</p>
        </div>
        <div className="contact-links">
          <a className="button button-light" href={`mailto:${EMAIL}`}>Email me <span aria-hidden="true">↗</span></a>
          <a href={LINKEDIN_URL}>LinkedIn</a>
          <a href="tel:+27849192581">Call</a>
          <a href="https://wa.me/27849192581">WhatsApp</a>
          <a href={CV_URL} download>Download CV (PDF)</a>
        </div>
      </div>
    </section>
  );
}
