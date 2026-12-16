import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Entete } from "@/composants/Entete";
import { Pied } from "@/composants/Pied";
import { BadgesStores } from "@/composants/BadgesStores";
import { RedirectionStore } from "@/composants/RedirectionStore";
import { APP_PUBLIEE, LIENS_STORES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Télécharger l'application",
  description: "Téléchargez ENERGEO sur Android ou iPhone.",
  alternates: { canonical: "/telecharger" },
};

// La page du QR code. Quand l'app est publiée, elle envoie directement vers le bon store
// selon le téléphone ; sur ordinateur, elle montre les deux boutons.
export default function Telecharger() {
  return (
    <>
      <Entete />
      <main className="mx-auto flex min-h-[60dvh] max-w-xl flex-col items-center justify-center gap-6 px-5 pt-32 pb-16 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight">Télécharger ENERGEO</h1>
        {APP_PUBLIEE ? (
          <>
            <RedirectionStore appStore={LIENS_STORES.appStore} googlePlay={LIENS_STORES.googlePlay} />
            <p className="text-lg text-gris">Choisissez votre store :</p>
            <BadgesStores centre />
          </>
        ) : (
          <>
            <p className="text-lg leading-relaxed text-gris">
              L&apos;application sera bientôt disponible sur Android et iPhone. Revenez sur cette page pour la télécharger.
            </p>
            <Link href="/" className="btn btn-primary min-h-12 gap-2 rounded-full px-6">
              Découvrir ENERGEO
              <ArrowRight className="icone-avance size-5" aria-hidden="true" />
            </Link>
          </>
        )}
      </main>
      <Pied />
    </>
  );
}
