import { ImageResponse } from "next/og";
import { GEO } from "@/components/brand/geometry";
import { site } from "@/content/site";
import { hero } from "@/content/home";

// Dynamic default OG image built from the brand tokens and the logo geometry.
export const alt = `${site.name}: strategy meets creativity`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const c = GEO.colors;
  const [x, y, w, h] = GEO.mark.viewBox;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: c.ink, padding: 72, alignItems: "center", gap: 64 }}>
        <svg width={300} height={300 * (h / w)} viewBox={`${x} ${y} ${w} ${h}`}>
          <path d={GEO.mark.n} fill={c.sand} />
          <path d={GEO.mark.swoosh} fill={c.coral} />
          <path d={GEO.mark.arrow + GEO.mark.stem} fill={c.forest} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 30, letterSpacing: 6, color: "#A6A18E", textTransform: "uppercase" }}>{site.name}</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1, color: "#ECE4D7", textTransform: "uppercase" }}>Strategy meets creativity.</div>
          <div style={{ fontSize: 30, color: c.sand }}>{hero.accent}</div>
        </div>
      </div>
    ),
    size,
  );
}
