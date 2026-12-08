import { ImageResponse } from "next/og";
import { hero, site } from "@/data/portfolio";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#050505",
          color: "#EDEDED",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#8A8F98", letterSpacing: 6 }}>
          <span>{site.location}</span>
          <span>[ PORTFOLIO {site.year} ]</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, lineHeight: 0.95, letterSpacing: -4 }}>
          {hero.nameLines.map((line) => (
            <span key={line} style={{ textShadow: "-4px 0 #27E3FF, 4px 0 #FF3DCB" }}>
              {line}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 28, letterSpacing: 10 }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#FF9F6B", marginRight: 20 }} />
          {site.role.toUpperCase()}
        </div>
      </div>
    ),
    size,
  );
}
