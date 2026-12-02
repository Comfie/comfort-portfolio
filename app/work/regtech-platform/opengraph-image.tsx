import { caseStudyOgImage } from "../../lib/case-study";

export const alt = "KYC/AML RegTech platform — case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return caseStudyOgImage("regtech-platform");
}
