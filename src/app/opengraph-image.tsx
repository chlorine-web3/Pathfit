import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Pathfit — role fit, read from your profile.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const fontsDir = path.join(process.cwd(), "src/app/og-fonts");
  const [heading, body, photo] = await Promise.all([
    readFile(path.join(fontsDir, "CormorantGaramond-SemiBold.ttf")),
    readFile(path.join(fontsDir, "Lora-Regular.ttf")),
    readFile(path.join(process.cwd(), "public/images/site-bg.jpg")),
  ]);
  const photoDataUri = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", position: "relative", width: "100%", height: "100%" }}>
        <img
          src={photoDataUri}
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            background: "rgba(20,19,18,0.7)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: "100%",
            padding: "80px",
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
              color: "rgba(253,251,246,0.82)",
              marginTop: 32,
              maxWidth: 780,
              lineHeight: 1.45,
            }}
          >
            Pathfit reads your LinkedIn profile and tells you, plainly, which roles it actually matches.
          </div>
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
