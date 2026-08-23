import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/siteConfig";

export const alt = siteConfig.title;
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
          padding: "80px",
          backgroundColor: "#0b1b33",
          backgroundImage:
            "linear-gradient(to bottom right, #0b1b33, #071224)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 6,
              backgroundColor: "#b8933f",
            }}
          />
          <span style={{ fontSize: 28, color: "#ffffff", fontWeight: 600 }}>
            {siteConfig.shortTitle}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 56,
            fontSize: 56,
            fontWeight: 600,
            color: "#ffffff",
            lineHeight: 1.15,
            maxWidth: 900,
          }}
        >
          Financial Models Built for Better Business Decisions.
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 24,
            color: "#b8933f",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Financial Analyst · Financial Modeling · Excel &amp; Business Analysis
        </div>
      </div>
    ),
    { ...size }
  );
}
