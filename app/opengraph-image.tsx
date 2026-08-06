import { ImageResponse } from "next/og";
import { SITE_NAME } from "./lib/site";

export const alt = "Comfort Nyatsine — Senior Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#080808",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div style={{ width: "48px", height: "3px", background: "#FF6B35" }} />
          <div
            style={{
              color: "#FF6B35",
              fontSize: "24px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            Johannesburg, South Africa
          </div>
        </div>

        <div
          style={{
            color: "#F2EDE4",
            fontSize: "104px",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          {SITE_NAME}
        </div>

        <div
          style={{
            color: "#F2EDE4",
            opacity: 0.65,
            fontSize: "40px",
            marginTop: "20px",
          }}
        >
          Senior Full Stack Engineer
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "56px",
            flexWrap: "wrap",
          }}
        >
          {[".NET", "Angular", "Microservices", "AWS", "Next.js"].map((t) => (
            <div
              key={t}
              style={{
                color: "#FF6B35",
                fontSize: "26px",
                border: "1px solid #FF6B3555",
                background: "#FF6B3510",
                padding: "10px 20px",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
