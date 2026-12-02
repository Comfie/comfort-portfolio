import Link from "next/link";
import { SITE_NAME } from "../lib/site";
import HeroDomains from "../components/HeroDomains";

const beforeBundle = 10.4;
const afterBundle = 3.8;
const bundleRatio = afterBundle / beforeBundle;
const [givenName, ...familyName] = SITE_NAME.split(" ");

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="hero-role">Senior full stack engineer & technical lead</p>
          <h1 id="hero-name">
            {givenName} <span>{familyName.join(" ")}</span>
          </h1>
          <p className="hero-intro">
            I lead the build, release and operation of production software for{" "}
            <HeroDomains />
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#work-with-me">Work with me <span aria-hidden="true">↗</span></a>
            <a className="hero-secondary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <div className="hero-evidence">
          <figure className="bundle-chart">
            <figcaption>
              <div>
                <span className="chart-context">KYC/AML platform</span>
                <span className="chart-title">Initial Angular bundle</span>
              </div>
              <span className="chart-change">{Math.round((1 - bundleRatio) * 100)}% smaller</span>
            </figcaption>
            <div className="chart-plot">
              <div className="chart-row">
                <div className="chart-label"><span>Before</span><strong>{beforeBundle} MB</strong></div>
                <div className="chart-track" aria-hidden="true"><span className="chart-bar chart-before" /></div>
              </div>
              <div className="chart-row">
                <div className="chart-label"><span>After</span><strong>{afterBundle} MB</strong></div>
                <div className="chart-track" aria-hidden="true">
                  <span className="chart-bar chart-after" style={{ height: `${bundleRatio * 100}%` }} />
                </div>
              </div>
            </div>
            <Link href="/work/regtech-platform/">Read the modernisation case study <span aria-hidden="true">↗</span></Link>
          </figure>
          <dl className="hero-facts">
            <div><dt>Experience</dt><dd>8+ years</dd></div>
            <div><dt>Core stack</dt><dd>C# / .NET, Angular, AWS</dd></div>
            <div><dt>Based in</dt><dd>Johannesburg, South Africa</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
