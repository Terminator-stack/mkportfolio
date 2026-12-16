import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Icon shown when the site is saved to a phone's home screen. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "radial-gradient(circle at 30% 0%, #24301a, #0a0a0a 70%)", color: "#9CE61A", fontSize: 84, fontWeight: 700, letterSpacing: -5 }}>
        MK
      </div>
    ),
    size,
  );
}
