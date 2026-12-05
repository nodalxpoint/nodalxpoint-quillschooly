import { ImageResponse } from "next/og";

export const alt = "QuillSchool School ERP: One Platform. Complete School Management.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0B1B45", color: "#fff", padding: "72px 80px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: "#1D4ED8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 800 }}>Q</div>
          <div style={{ fontSize: 40, fontWeight: 800 }}>QuillSchool</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#93B4F8", textTransform: "uppercase" }}>School ERP for Indian schools</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, marginTop: 18 }}>One Platform.</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: "#93B4F8" }}>Complete School Management.</div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 28, color: "#B9C6E4" }}>
          <span>15 modules</span><span>·</span><span>WhatsApp alerts</span><span>·</span><span>Priced per student</span>
        </div>
      </div>
    ),
    size,
  );
}

// Built once at build time (also required for the static export used at nodalxpoint.com/quillschool).
export const dynamic = "force-static";
