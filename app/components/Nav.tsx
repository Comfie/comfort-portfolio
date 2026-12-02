import Link from "next/link";
import { CV_URL, SITE_NAME } from "../lib/site";
import SectionNav from "./SectionNav";

export default function Nav({ trackSections = false }: { trackSections?: boolean }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-content">
          <Link className="wordmark" href="/" aria-label={`${SITE_NAME} home`}>
            <span className="monogram" aria-hidden="true">CN</span>
            <span className="wordmark-name">{SITE_NAME}</span>
          </Link>
          <SectionNav trackSections={trackSections} />
          <a className="header-cv" href={CV_URL} download>Download CV <span aria-hidden="true">↓</span></a>
        </div>
      </header>
    </>
  );
}
