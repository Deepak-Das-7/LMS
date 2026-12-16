import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — Multi-Tenant Learning Portal`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function RootOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #2563eb 100%)",
          color: "#f8fafc",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "54px",
              height: "54px",
              borderRadius: "14px",
              background: "rgba(255, 255, 255, 0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontWeight: 800,
              border: "1px solid rgba(255,255,255,0.25)",
            }}
          >
            EP
          </div>
          <span style={{ fontSize: "24px", fontWeight: 700, opacity: 0.95 }}>
            {siteConfig.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <span
            style={{
              fontSize: "18px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#93c5fd",
              fontWeight: 700,
            }}
          >
            Classes 1–12 · Notes · Video Lectures · Test Series
          </span>
          <div style={{ fontSize: "60px", fontWeight: 800, lineHeight: 1.1 }}>
            Structured Learning &amp; Online Test Platform
          </div>
          <div style={{ fontSize: "24px", color: "#cbd5e1", lineHeight: 1.4 }}>
            Multi-organization workspaces with chapter notes, PDF study libraries, flashcards, and timed exams.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "22px",
            fontSize: "20px",
            color: "#e2e8f0",
          }}
        >
          <span>Role-Based Teacher &amp; Student Portals</span>
          <span>Mobile &amp; Desktop Ready</span>
        </div>
      </div>
    ),
    size
  );
}
