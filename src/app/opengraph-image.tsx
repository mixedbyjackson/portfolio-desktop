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
          background: "radial-gradient(ellipse at 50% 40%, #262626 0%, #0e0e0e 70%)",
          color: "#ececec",
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: "#8c8c8c" }}>{profile.role}</div>
        <div style={{ fontSize: 88, fontWeight: 500, lineHeight: 1.05, marginTop: 16 }}>{profile.name}</div>
        <div style={{ fontSize: 34, marginTop: 20, color: "#8c8c8c" }}>{profile.tagline}</div>
      </div>
    ),
    size,
  );
}
