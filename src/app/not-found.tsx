import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Entete } from "@/composants/Entete";

export default function PageIntrouvable() {
  return (
    <>
      <Entete />
      <main className="mx-auto flex min-h-[70dvh] max-w-xl flex-col items-center justify-center gap-5 px-5 pt-32 pb-16 text-center">
        <p className="text-sm font-extrabold tracking-[0.08em] text-bleu uppercase">Erreur 404</p>
        <h1 className="text-4xl font-extrabold tracking-tight">Cette page n&apos;existe pas</h1>
        <p className="text-lg text-gris">L&apos;adresse est peut-être mal écrite, ou la page a été déplacée.</p>
        <Link href="/" className="btn btn-primary min-h-12 gap-2 rounded-full px-6"><ArrowLeft className="size-5" aria-hidden="true" />Retour à l&apos;accueil</Link>
      </main>
    </>
  );
}
