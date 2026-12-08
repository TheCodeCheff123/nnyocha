import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Nnyocha: We connect research with funding & support";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [logo, collage] = await Promise.all([
    readFile(join(process.cwd(), "public/images/logo-white.png")),
    readFile(join(process.cwd(), "public/images/hero-collage.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const collageSrc = `data:image/png;base64,${collage.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #142a0b 0%, #1f4410 45%, #3b7a1d 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          { }
          <img src={logoSrc} width={300} height={68} alt="" />
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, marginTop: 48, letterSpacing: -2 }}>
            We connect research with funding & support
          </div>
          <div style={{ fontSize: 26, marginTop: 28, opacity: 0.8, lineHeight: 1.35 }}>
            Africa&apos;s trusted research infrastructure for researchers, funders and mentors.
          </div>
        </div>
        { }
        <img src={collageSrc} width={440} height={440} alt="" />
      </div>
    ),
    size,
  );
}
