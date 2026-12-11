import { ImageResponse } from "next/og";
import { getProfile } from "@/lib/content";

export const alt = "Portfolio preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const profile = getProfile();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 72,
          background: "radial-gradient(circle at 85% 90%, #ff6b35 0%, #1b1a19 55%)",
          color: "#f4f1ea",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#ff6b35" }}>{profile.role}</div>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05, marginTop: 16 }}>{profile.name}</div>
        <div style={{ fontSize: 34, marginTop: 20, opacity: 0.8 }}>{profile.tagline}</div>
      </div>
    ),
    size,
  );
}
