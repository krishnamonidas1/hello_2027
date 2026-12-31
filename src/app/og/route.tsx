import { ImageResponse } from "next/og";

// Preview image for shared links. The sender's name is in the preview title, which handles every script.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(180deg,#101a30,#070b18)", color: "#f5f3ee" }}>
        <div style={{ fontSize: 44, letterSpacing: 16 }}>HELLO,</div>
        <div style={{ fontSize: 250, color: "#e8c77b" }}>2027.</div>
        <div style={{ fontSize: 40 }}>A New Year wish is waiting for you</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
