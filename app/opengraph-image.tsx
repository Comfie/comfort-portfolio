import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TITLE } from "./lib/site";

export const alt = SITE_TITLE;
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
          background: "#102336",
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
          <div style={{ width: "48px", height: "3px", background: "#D6F590" }} />
          <div
            style={{
              color: "#D6F590",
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
            color: "#FFFFFF",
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
            color: "#FFFFFF",
            opacity: 0.65,
            fontSize: "40px",
            marginTop: "20px",
          }}
        >
          Senior Full Stack Engineer &amp; Technical Lead
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "56px",
            flexWrap: "wrap",
          }}
        >
          {["C# / .NET", "Angular", "AWS", "Event-driven systems"].map((t) => (
            <div
              key={t}
              style={{
                color: "#D6F590",
                fontSize: "26px",
                border: "1px solid #D6F59055",
                background: "#D6F59010",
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
