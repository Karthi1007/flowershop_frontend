import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name} – ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [mark, garland] = await Promise.all([
    readFile(join(process.cwd(), "public/logo-mark.svg")),
    readFile(join(process.cwd(), "public/images/products/g-wedding-rose.svg")),
  ]);
  const src = (b: Buffer) => `data:image/svg+xml;base64,${b.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#4A0D1E", color: "#FFF8EC", fontFamily: "serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 70px", width: "62%" }}>
          { }
          <img src={src(mark)} width={130} height={130} alt="" />
          <div style={{ fontSize: 22, letterSpacing: 8, color: "#E9CF7A", marginTop: 24 }}>SRI MANIKANDAN</div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1 }}>Petals World</div>
          <div style={{ fontSize: 32, marginTop: 24, color: "#F29F05" }}>Fresh flower garlands & bouquets</div>
          <div style={{ fontSize: 24, marginTop: 10, opacity: 0.75 }}>Hand-tied every morning · Same-day delivery in {site.address.city}</div>
        </div>
        <div style={{ display: "flex", width: "38%", alignItems: "center", justifyContent: "center", padding: 30 }}>
          { }
          <img src={src(garland)} width={400} height={500} alt="" style={{ borderRadius: "200px 200px 24px 24px", border: "8px solid #C9A227", objectFit: "cover" }} />
        </div>
      </div>
    ),
    size
  );
}
