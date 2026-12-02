import { GITHUB_URL, LINKEDIN_URL, SITE_NAME } from "../lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-content">
        <span>{SITE_NAME}</span>
        <div>
          <a href={LINKEDIN_URL}>LinkedIn</a>
          <a href={GITHUB_URL}>GitHub</a>
        </div>
      </div>
    </footer>
  );
}
