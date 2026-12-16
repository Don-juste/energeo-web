import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SLOGAN } from "@/lib/site";

// Image affichée quand on partage le site sur WhatsApp ou Facebook (1200 × 630).
// Fabriquée une fois au build, d'après le cadre « Image de partage » de la maquette.
export const alt = "ENERGEO : trouvez du carburant, même en cas de pénurie. Essence, gasoil, gaz, au Bénin.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dossier = join(process.cwd(), "src/app/partage");

async function enDataUrl(fichier: string) {
  const octets = await readFile(join(dossier, fichier));
  return `data:image/png;base64,${octets.toString("base64")}`;
}

export default async function ImagePartage() {
  const [normal, gras, logo, capture] = await Promise.all([
    readFile(join(dossier, "archivo-latin-400-normal.woff")),
    readFile(join(dossier, "archivo-latin-800-normal.woff")),
    enDataUrl("logo.png"),
    enDataUrl("capture-resultats.png"),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 80px", background: "#f4f3ef", fontFamily: "Archivo", color: "#0f1b2d" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 28, width: 660 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse n'accepte que <img> */}
            <img src={logo} width={64} height={64} style={{ borderRadius: 16 }} alt="" />
            <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: 1 }}>ENERGEO</span>
          </div>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.06, letterSpacing: -1 }}>{SLOGAN}</div>
          <div style={{ fontSize: 28, color: "#3d4a5c" }}>Essence · Gasoil · Gaz — au Bénin</div>
        </div>
        <div style={{ display: "flex", width: 300, height: 630, paddingTop: 90 }}>
          <div style={{ display: "flex", width: 300, height: 633, border: "10px solid #0f1b2d", borderRadius: 40, background: "#0f1b2d", overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse n'accepte que <img> */}
            <img src={capture} width={280} height={572} style={{ borderRadius: 30, objectFit: "cover", objectPosition: "top" }} alt="" />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo", data: normal, weight: 400, style: "normal" },
        { name: "Archivo", data: gras, weight: 800, style: "normal" },
      ],
    },
  );
}
