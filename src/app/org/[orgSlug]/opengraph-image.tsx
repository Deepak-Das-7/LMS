import { ImageResponse } from "next/og";
import { resolvePublicOrganization } from "@/lib/tenant/resolve-org";
import { siteConfig } from "@/config/site";

export const alt = `Organization Learning Portal | ${siteConfig.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OrgOpenGraphImage(props: {
  params: Promise<{ orgSlug: string }>;
}) {
  const { orgSlug } = await props.params;
  let orgName = siteConfig.name;
  let primary = "#2563eb";
  let secondary = "#1e3a8a";
  let planLabel = "Academic Portal";

  try {
    const org = await resolvePublicOrganization({
      orgSlug,
      fallbackToFirstActive: false,
    });
    if (org) {
      orgName = org.name;
      primary = org.primaryColor || primary;
      secondary = org.secondaryColor || secondary;
      planLabel = `${org.plan} Workspace`;
    }
  } catch {
    // Render crisp fallback OG card if DB is unreachable
  }

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: `linear-gradient(135deg, #0f172a 0%, ${secondary} 45%, ${primary} 100%)`,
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
            @{orgSlug} · {planLabel}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "60px", fontWeight: 800, lineHeight: 1.1 }}>
            {orgName}
          </div>
          <div style={{ fontSize: "26px", color: "#e2e8f0", lineHeight: 1.4, maxWidth: "900px" }}>
            Structured classes, chapter study notes, curated lectures, digital books, and online test series.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            paddingTop: "20px",
            fontSize: "20px",
            color: "#f1f5f9",
          }}
        >
          <span>Explore Classes &amp; Free Sample Previews</span>
          <span>/org/{orgSlug}</span>
        </div>
      </div>
    ),
    size
  );
}
