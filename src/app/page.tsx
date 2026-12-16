import { Entete } from "@/composants/Entete";
import { Pied } from "@/composants/Pied";
import { TelephonesDuo } from "@/composants/TelephonesDuo";
import { VideoDemo } from "@/composants/VideoDemo";
import { BadgesStores } from "@/composants/BadgesStores";
import { Faq } from "@/composants/Faq";
import { CodeQr } from "@/composants/CodeQr";
import { JsonLd } from "@/composants/JsonLd";
import { ABONNEMENTS, APP_PUBLIEE, CONTACT, formaterPrix, SLOGAN, urlAbsolue } from "@/lib/site";
import { jsonLdAccueil } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Check, Clock3, Fuel, MapPin, MessageCircle, Route } from "lucide-react";

// Les trois gestes de l'app : une vraie suite, d'où les numéros.
const ETAPES = [
  { titre: "Choisissez le produit", texte: "Essence, gasoil ou gaz." },
  { titre: "Voyez les stations qui en ont", texte: "La plus proche d'abord, avec l'heure de la dernière mise à jour." },
  { titre: "Allez-y", texte: "« Y aller » ouvre l'itinéraire dans Google Maps." },
];

const ATOUTS = [
  { titre: "Fini les tours de stations pour rien", texte: "Vous savez avant de partir où il y a du carburant.", Icone: Route },
  { titre: "Un stock tenu par les stations", texte: "Chaque station met à jour ce qu'elle a, en un geste, et vous voyez à quelle heure.", Icone: Clock3 },
  { titre: "L'essence, le gasoil et le gaz", texte: "Les trois au même endroit, pour la voiture, la moto, le camion ou la cuisine.", Icone: Fuel },
  { titre: "Votre position reste à vous", texte: "Elle sert seulement à trouver les stations proches. Elle n'est jamais enregistrée.", Icone: MapPin },
];

// Ce que donne l'abonnement : uniquement ce que fait réellement l'app (voir les conditions d'utilisation).
const INCLUS = [
  "Les stations qui ont de l'essence, du gasoil ou du gaz",
  "La plus proche en premier, avec l'heure de mise à jour",
  "L'itinéraire vers la station en un geste",
  "Paiement par Mobile Money",
];

const conteneur = "mx-auto w-full max-w-6xl px-5 md:px-12";
const h2 = "titre-large text-[30px] leading-[1.08] text-encre md:text-[44px]";

export default function Accueil() {
  const [mensuel, annuel] = ABONNEMENTS;
  const economie = mensuel.prix * 12 - annuel.prix; // 12 × 500 − 5 000 = 1 000 FCFA
  const FORMULES = [
    { nom: "Mensuel", prix: mensuel.prix, duree: "pour 30 jours", precision: "Idéal pour essayer", avantageuse: false },
    { nom: "Annuel", prix: annuel.prix, duree: "pour 365 jours", precision: `${formaterPrix(economie)} d'économie sur l'année`, avantageuse: true },
  ];

  return (
    <>
      <JsonLd donnees={jsonLdAccueil()} />
      <Entete />
      <main>
        {/* Haut de page : le bleu de l'app, plein écran. Les téléphones débordent sur la section suivante. */}
        <section className="relative bg-bleu text-white">
          <div className={`${conteneur} grid items-center gap-10 pt-32 md:grid-cols-[1.1fr_0.9fr] md:gap-8 md:pt-40`}>
            <div className="flex flex-col gap-6 md:pb-24">
              <h1 className="titre-large text-[40px] leading-[1.02] [font-stretch:108%] sm:text-[52px] sm:[font-stretch:118%] lg:text-[68px]">{SLOGAN}</h1>
              <p className="max-w-[34rem] text-lg leading-relaxed text-blue-50 md:text-xl">
                ENERGEO vous montre les stations-service autour de vous qui ont de l&apos;essence, du gasoil ou du gaz. Le stock est mis à jour par les stations elles-mêmes.
              </p>
              <div className="flex flex-col gap-3">
                <BadgesStores />
                {!APP_PUBLIEE && <p className="text-[15px] font-semibold text-blue-100">Bientôt disponible sur Android et iPhone.</p>}
              </div>
            </div>
            <div className="-mb-28 md:-mb-36">
              <TelephonesDuo />
            </div>
          </div>
        </section>

        {/* Comment ça marche : trois étapes et la vidéo */}
        <section id="fonctionnement" className="pt-40 pb-16 md:pt-52 md:pb-24">
          <div className={`${conteneur} grid items-start gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16`}>
            <div className="flex flex-col gap-10">
              <h2 className={h2}>Trois gestes pour trouver du carburant</h2>
              <ol className="flex flex-col">
                {ETAPES.map((e, i) => (
                  <li key={e.titre} className="grid grid-cols-[4.5rem_1fr] gap-x-4 border-t border-trait py-6 last:border-b md:grid-cols-[6rem_1fr]">
                    <span aria-hidden="true" className="titre-large text-[56px] leading-none text-bleu md:text-[72px]">
                      {i + 1}
                    </span>
                    <div className="flex flex-col gap-1.5 pt-1">
                      <h3 className="text-xl font-extrabold md:text-2xl">{e.titre}</h3>
                      <p className="text-[17px] leading-relaxed text-gris">{e.texte}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="md:pt-4">
              <VideoDemo />
            </div>
          </div>
        </section>

        {/* Pourquoi : une liste aérée, sans cartes */}
        <section className="py-16 md:py-24">
          <div className={`${conteneur} flex flex-col gap-10`}>
            <h2 className={`${h2} max-w-2xl`}>Moins de route, moins d&apos;attente</h2>
            <ul className="grid gap-x-12 md:grid-cols-2">
              {ATOUTS.map((a) => (
                <li key={a.titre} className="flex gap-4 border-t border-trait py-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-bleu text-white">
                    <a.Icone className="size-6" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg font-extrabold">{a.titre}</h3>
                    <p className="leading-relaxed text-gris">{a.texte}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Abonnement : deux formules présentées de la même façon, l'annuelle signalée comme la plus avantageuse */}
        <section id="abonnement" className="bg-white py-16 md:py-24">
          <div className={`${conteneur} flex flex-col items-center gap-10`}>
            <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
              <h2 className={h2}>Choisissez votre abonnement</h2>
              <p className="text-lg leading-relaxed text-gris">
                L&apos;abonnement vous donne accès à la recherche de stations, pour l&apos;essence, le gasoil et le gaz, partout au Bénin.
              </p>
            </div>

            <ul className="grid w-full max-w-4xl gap-6 md:grid-cols-2">
              {FORMULES.map((f) => (
                <li
                  key={f.nom}
                  className={`relative flex flex-col gap-6 rounded-3xl border bg-white p-7 md:p-8 ${f.avantageuse ? "border-2 border-bleu shadow-[0_20px_40px_-24px_rgb(0_82_255/0.55)]" : "border-trait"}`}
                >
                  {f.avantageuse && (
                    <span className="absolute -top-3.5 left-7 rounded-full bg-bleu px-3.5 py-1 text-sm font-bold text-white">La plus avantageuse</span>
                  )}
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-xl font-extrabold">{f.nom}</h3>
                    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="titre-large text-[40px] leading-none whitespace-nowrap [font-stretch:100%]">{formaterPrix(f.prix)}</span>
                      <span className="whitespace-nowrap text-gris">{f.duree}</span>
                    </p>
                    <p className={`text-[15px] font-semibold ${f.avantageuse ? "text-dispo" : "text-gris"}`}>{f.precision}</p>
                  </div>
                  <ul className="flex flex-col gap-3 border-t border-trait pt-6">
                    {INCLUS.map((i) => (
                      <li key={i} className="flex items-start gap-3 text-[16px] leading-snug">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-bleu-clair text-bleu">
                          <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {i}
                      </li>
                    ))}
                  </ul>
                  <Link href="/telecharger" className={`btn mt-auto min-h-12 gap-2 rounded-full text-base ${f.avantageuse ? "btn-primary" : "btn-outline border-encre text-encre hover:bg-encre hover:text-white"}`}>
                    Choisir {f.nom.toLowerCase()}
                    <ArrowRight className="icone-avance size-5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            <p className="max-w-2xl text-center text-[15px] leading-relaxed text-gris">
              Le prix affiché est le prix payé, frais compris. L&apos;abonnement ne se renouvelle pas tout seul : vous êtes libre de le prolonger.
            </p>
          </div>
        </section>

        {/* Questions : deux colonnes sur ordinateur, les réponses restent dans une largeur lisible */}
        <section id="questions" className="py-16 md:py-24">
          <div className={`${conteneur} grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16`}>
            <div className="flex flex-col gap-4 md:sticky md:top-28 md:self-start">
              <h2 className={h2}>Vos questions</h2>
              <p className="text-lg leading-relaxed text-gris">Une autre question ? L&apos;équipe répond sur WhatsApp.</p>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-neutral min-h-12 w-fit gap-2.5 rounded-full px-6 text-base">
                <MessageCircle className="size-5" aria-hidden="true" />
                Écrire sur WhatsApp
              </a>
            </div>
            <Faq />
          </div>
        </section>

        {/* Téléchargement : le bleu du haut de page referme la page */}
        <section id="telecharger" className="bg-bleu text-white">
          <div className={`${conteneur} flex flex-col items-start gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20`}>
            <div className="flex flex-col gap-5">
              <h2 className="titre-large text-[34px] leading-[1.05] md:text-[52px]">Téléchargez ENERGEO</h2>
              <BadgesStores />
              {!APP_PUBLIEE && <p className="font-semibold text-blue-100">Bientôt disponible sur Android et iPhone.</p>}
            </div>
            {/* Le QR code n'a de sens que sur ordinateur, et seulement quand l'app est publiée. */}
            {APP_PUBLIEE && (
              <div className="hidden flex-col items-center gap-2 md:flex">
                <div className="rounded-2xl bg-white p-3">
                  <CodeQr adresse={urlAbsolue("/telecharger")} />
                </div>
                <p className="text-sm text-blue-100">Scannez avec votre téléphone</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Pied />
    </>
  );
}
