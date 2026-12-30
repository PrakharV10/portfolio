import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };

// Shared layout for generated link-preview images.
export function OgCard({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ffffff", padding: 72, fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#1f3fd1", letterSpacing: 1, textTransform: "uppercase" }}>{eyebrow}</div>
      <div style={{ display: "flex", fontSize: 68, fontWeight: 700, color: "#14161a", lineHeight: 1.1, maxWidth: 1000 }}>{title}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "2px solid #e3e6ea", paddingTop: 28, fontSize: 28, color: "#4a4f57" }}>
        <div style={{ display: "flex", fontWeight: 700, color: "#14161a" }}>{site.name}</div>
        <div style={{ display: "flex" }}>{site.url.replace("https://", "")}</div>
      </div>
    </div>
  );
}
