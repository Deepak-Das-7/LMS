import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `Courses & Curriculum Catalog | ${siteConfig.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function CoursesOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0b132b 0%, #1d4ed8 60%, #0ea5e9 100%)",
          color: "#ffffff",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "24px", fontWeight: 700 }}>{siteConfig.name}</span>
          <span
            style={{
              fontSize: "18px",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.18)",
              fontWeight: 600,
            }}
          >
            Public Curriculum Catalog
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "58px", fontWeight: 800, lineHeight: 1.12 }}>
            Courses, Chapter Notes &amp; Live Tests
          </div>
          <div style={{ fontSize: "25px", color: "#e0f2fe", lineHeight: 1.4, maxWidth: "920px" }}>
            Filter by grade band (Class 1–12), inspect free sample chapter notes &amp; video lectures, and join your institute portal.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: "20px",
            color: "#bae6fd",
            fontWeight: 600,
          }}
        >
          <span>Free Sample Previews</span>
          <span>•</span>
          <span>PDF &amp; HTML Notes</span>
          <span>•</span>
          <span>Timed Test Series</span>
        </div>
      </div>
    ),
    size
  );
}
