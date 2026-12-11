import { ImageResponse } from "next/og";

export const alt = "Atelier — Quiet rooms, made to last.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f3efe8", color: "#1b1915", padding: 72 }}>
        <div style={{ fontSize: 40, letterSpacing: -1 }}>Atelier.</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, lineHeight: 0.95, letterSpacing: -4 }}>Quiet rooms,</div>
          <div style={{ fontSize: 104, lineHeight: 0.95, letterSpacing: -4, color: "#9c6b48" }}>made to last.</div>
        </div>
        <div style={{ fontSize: 22, color: "#6b655b", letterSpacing: 4, textTransform: "uppercase" }}>Interior architecture · Copenhagen & Lisbon</div>
      </div>
    ),
    size,
  );
}
