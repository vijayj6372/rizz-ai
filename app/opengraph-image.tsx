import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Rizz AI — Free AI Dating Assistant, Pickup Lines & Couple Games";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(join(process.cwd(), "public/images/rizz-logo.png"));
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #BCCFFA 0%, #D9E2FF 48%, #FFF0F3 100%)",
          color: "#17192E",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="Rizz AI logo"
            width={64}
            height={64}
            style={{ borderRadius: "16px" }}
          />
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: "-0.02em" }}>
            <span>Rizz&nbsp;</span>
            <span style={{ color: "#E63E4E" }}>AI</span>
          </div>
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(255, 255, 255, 0.85)",
              border: "1px solid #C6D4FA",
              fontSize: 20,
              fontWeight: 700,
              color: "#3048C5",
            }}
          >
            100% Free &amp; Private
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#17192E",
            }}
          >
            Your AI Dating Wingman, Pickup Lines &amp; Couple Games
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#3E4463",
              fontWeight: 500,
            }}
          >
            Instant chat screenshot replies, 1,000+ openers, browser-private looksmaxing analysis, and 93 interactive couple games.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {["AI Wingman", "Pickup Lines", "93 Couple Games", "Looksmaxing AI"].map((pill) => (
            <div
              key={pill}
              style={{
                display: "flex",
                padding: "12px 22px",
                borderRadius: "999px",
                background: "#F66668",
                color: "#FFFFFF",
                fontSize: 21,
                fontWeight: 700,
              }}
            >
              {pill}
            </div>
          ))}
          <div
            style={{
              marginLeft: "auto",
              fontSize: 22,
              fontWeight: 700,
              color: "#3E4463",
            }}
          >
            rizzai.space
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
