import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { DESCRIPTION, NOM, SLOGAN, urlSite } from "@/lib/site";
import "./globals.css";

// Police Archivo incluse dans le projet : pas d'appel à Google Fonts.
// Version variable avec l'axe de largeur : les titres utilisent Archivo « étiré », comme les panneaux des stations.
const archivo = localFont({
  src: "./polices/archivo-latin.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
  display: "swap",
});

export function generateMetadata(): Metadata {
  return {
    metadataBase: urlSite(),
    title: { default: `${NOM} — ${SLOGAN.replace(/\.$/, "")}`, template: `%s | ${NOM}` },
    description: DESCRIPTION,
    applicationName: NOM,
    alternates: { canonical: "/" },
    openGraph: { type: "website", locale: "fr_BJ", siteName: NOM },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = { themeColor: "#0052ff" };

export default function RacineLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="energeo" className={archivo.variable}>
      <body className="min-h-dvh bg-fond font-sans text-encre antialiased">{children}</body>
    </html>
  );
}
