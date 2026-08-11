import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Pathfit — role fit, read from your profile.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const fontsDir = path.join(process.cwd(), "src/app/og-fonts");
  const [heading, body] = await Promise.all([
    readFile(path.join(fontsDir, "CormorantGaramond-SemiBold.ttf")),
    readFile(path.join(fontsDir, "Lora-Regular.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#201f1d",
          backgroundImage: "radial-gradient(circle at 78% 18%, rgba(90,82,72,0.55), transparent 55%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 56 }}>
          <div style={{ width: 14, height: 14, borderRadius: 3, background: "#5a5248" }} />
          <div style={{ fontSize: 34, fontFamily: "Cormorant Garamond", color: "#fdfbf6", fontWeight: 600 }}>
            Pathfit
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontFamily: "Cormorant Garamond",
            fontWeight: 600,
            color: "#fdfbf6",
            lineHeight: 1.15,
            maxWidth: 920,
          }}
        >
          How well do you fit your next role?
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 27,
            fontFamily: "Lora",
            color: "rgba(253,251,246,0.72)",
            marginTop: 32,
            maxWidth: 780,
            lineHeight: 1.45,
          }}
        >
          Pathfit reads your LinkedIn profile and tells you, plainly, which roles it actually matches.
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant Garamond", data: heading, weight: 600, style: "normal" },
        { name: "Lora", data: body, weight: 400, style: "normal" },
      ],
    },
  );
}
