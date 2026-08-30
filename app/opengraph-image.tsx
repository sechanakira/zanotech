import { ImageResponse } from "next/og";
import { SITE_NAME } from "./lib/seo";

export const alt =
  "Zano Technologies — nearshore software teams in South Africa & Southern Africa for the UK, Ireland and Western Europe";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0f2b2b 0%, #008080 55%, #1ABC9C 100%)",
          color: "#ffffff",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>
          {SITE_NAME}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.1, letterSpacing: -2 }}>
            Nearshore software teams in Southern Africa
          </div>
          <div style={{ fontSize: 32, opacity: 0.9, lineHeight: 1.3 }}>
            For UK, Irish &amp; Western European businesses · Same time zone (GMT+2) ·
            Senior English-speaking engineers
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, opacity: 0.85 }}>
          South Africa · Zimbabwe · zanotech.io
        </div>
      </div>
    ),
    { ...size },
  );
}
