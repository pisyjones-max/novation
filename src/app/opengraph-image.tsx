import { ImageResponse } from "next/og";

export const alt = "Novation — digital agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Только латиница: встроенный шрифт ImageResponse не содержит кириллицы.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f4f2ec",
          color: "#0f0f14",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "#0f0f14", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 24, height: 24, borderRadius: "12px 12px 12px 0", background: "#d6ff4a" }} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>novation</div>
        </div>
        <div style={{ display: "flex", fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 1 }}>
          novation<span style={{ color: "#3b2bff" }}>.</span>
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#3b3b45" }}>Digital agency · Yandex Business · Avito · Web · Ads</div>
      </div>
    ),
    size,
  );
}
