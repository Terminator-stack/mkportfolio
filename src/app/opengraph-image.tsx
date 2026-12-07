import { ImageResponse } from "next/og";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — Full-Stack Developer & Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const [first, last] = SITE.name.split(" ");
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
          background:
            "radial-gradient(circle at 85% 15%, rgba(128,194,0,0.35), transparent 45%), radial-gradient(circle at 10% 100%, rgba(77,117,0,0.35), transparent 40%), #070807",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#9CE61A" }} />
          <div style={{ fontSize: 24, color: "#d9f99d", letterSpacing: 2 }}>
            AVAILABLE FOR FREELANCE & FULL-TIME WORK
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            <span>{first}&nbsp;</span>
            <span style={{ color: "#9CE61A" }}>{last}</span>
          </div>
          <div style={{ marginTop: 22, fontSize: 40, color: "rgba(255,255,255,0.78)" }}>
            Full-Stack Developer & Software Engineer
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {["Next.js", "React", "TypeScript", "Supabase"].map((t) => (
              <div
                key={t}
                style={{
                  padding: "10px 22px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "rgba(255,255,255,0.06)",
                  fontSize: 24,
                }}
              >
                {t}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 26, color: "rgba(255,255,255,0.6)" }}>
            {`${PROJECTS.length} projects · ${SITE.locationShort}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
