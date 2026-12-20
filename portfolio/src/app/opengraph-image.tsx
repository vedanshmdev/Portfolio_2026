import { ImageResponse } from "next/og";

import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#0f172a";
const CYAN = "#22d3ee";
const INK = "#f4f4f4";
const MUTED = "#94a3b8";

/** The link preview for every page: navy card, cyan accents, name and headline. */
export default function OpengraphImage() {
  const [firstName, ...lastName] = profile.name.split(" ");
  const host = new URL(profile.siteUrl).host.replace(/^www\./, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: NAVY,
          backgroundImage: `radial-gradient(ellipse 70% 60% at 85% 0%, rgba(34,211,238,0.22), transparent 70%)`,
          color: INK,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 30,
            color: CYAN,
            fontFamily: "monospace",
          }}
        >
          {`> ${profile.role.toLowerCase()}`}
          <div
            style={{
              width: 16,
              height: 32,
              marginLeft: 10,
              backgroundColor: CYAN,
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1 }}>
            {firstName}
          </div>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 1.05,
              color: CYAN,
            }}
          >
            {lastName.join(" ")}
          </div>
          <div
            style={{
              marginTop: 24,
              maxWidth: 900,
              fontSize: 28,
              lineHeight: 1.4,
              color: MUTED,
            }}
          >
            {profile.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(244,244,244,0.12)",
            paddingTop: 28,
            fontSize: 26,
            fontFamily: "monospace",
            color: MUTED,
          }}
        >
          <div style={{ display: "flex", color: INK }}>{host}</div>
          <div style={{ display: "flex" }}>{profile.location}</div>
        </div>
      </div>
    ),
    size
  );
}
