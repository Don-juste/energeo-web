import QRCode from "qrcode";

// QR code fabriqué au build, en SVG : net à toute taille, aucun appel à un service extérieur.
export async function CodeQr({ adresse }: { adresse: string }) {
  const svg = await QRCode.toString(adresse, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#0f1b2d", light: "#ffffff" } });
  const source = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  // eslint-disable-next-line @next/next/no-img-element -- un SVG fabriqué ici n'a pas besoin de next/image
  return <img src={source} alt={`QR code vers ${adresse}`} width={128} height={128} className="size-32" />;
}
