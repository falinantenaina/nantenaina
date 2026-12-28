import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/data/site";

export const alt = `${site.fullName} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/portrait.png"));
  const src = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#A6D0F2",
          color: "#14213D",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", width: 620 }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -4 }}>
            {site.firstName}
          </div>
          <div style={{ display: "flex", fontSize: 36, marginTop: 8 }}>{site.role}</div>
        </div>
        <img src={src} width={418} height={560} style={{ position: "absolute", right: 56, bottom: 0 }} />
      </div>
    ),
    { ...size },
  );
}
