import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Novation — клиенты, продажи и рост бизнеса в интернете";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (name: string) => readFile(path.join(process.cwd(), "src", "assets", "fonts", name));

export default async function OpengraphImage() {
  const [cyr, lat] = await Promise.all([font("manrope-cyrillic-800-normal.woff"), font("manrope-latin-800-normal.woff")]);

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
          fontFamily: "Manrope",
          fontWeight: 800,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "#0f0f14", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 24, height: 24, borderRadius: "12px 12px 12px 0", background: "#d6ff4a" }} />
          </div>
          <div style={{ display: "flex", fontSize: 34, letterSpacing: -1 }}>novation</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, letterSpacing: -3, lineHeight: 1.05 }}>
          <div style={{ display: "flex" }}>Клиенты, продажи</div>
          <div style={{ display: "flex" }}>
            и рост бизнеса<span style={{ color: "#3b2bff" }}>&nbsp;в интернете</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#3b3b45" }}>Яндекс Бизнес · Авито · Сайты · Реклама · Маркетплейсы</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", data: cyr, weight: 800, style: "normal" },
        { name: "Manrope", data: lat, weight: 800, style: "normal" },
      ],
    },
  );
}
