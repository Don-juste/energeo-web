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
import { Clock3, Fuel, MapPin, MessageCircle, Route } from "lucide-react";

// Les trois gestes de l'app : une vraie suite, d'où les numéros.
const ETAPES = [
  { titre: "Choisissez le produit", texte: "Essence, gasoil ou gaz." },
  { titre: "Voyez les stations qui en ont", texte: "La plus proche d'abord, avec l'heure de la dernière mise à jour." },
  { titre: "Allez-y", texte: "« Y aller » ouvre l'itinéraire dans Google Maps." },
];

// Les mêmes couleurs et les mêmes mots que dans l'app.
const ETATS = [
  { nom: "Disponible", texte: "La station a le produit. Vous pouvez y aller.", couleur: "bg-dispo", fond: "bg-dispo-fond text-dispo" },
  { nom: "Bientôt épuisé", texte: "Il en reste peu. Partez vite, ou choisissez une autre station.", couleur: "bg-bientot", fond: "bg-bientot-fond text-bientot" },
  { nom: "Épuisé", texte: "La station n'en a plus. Elle ne s'affiche pas dans vos résultats.", couleur: "bg-epuise", fond: "bg-epuise-fond text-epuise" },
];

const ATOUTS = [
  { titre: "Fini les tours de stations pour rien", texte: "Vous savez avant de partir où il y a du carburant.", Icone: Route },
  { titre: "Un stock tenu par les stations", texte: "Chaque station met à jour ce qu'elle a, en un geste, et vous voyez à quelle heure.", Icone: Clock3 },
  { titre: "L'essence, le gasoil et le gaz", texte: "Les trois au même endroit, pour la voiture, la moto, le camion ou la cuisine.", Icone: Fuel },
  { titre: "Votre position reste à vous", texte: "Elle sert seulement à trouver les stations proches. Elle n'est jamais enregistrée.", Icone: MapPin },
];

const conteneur = "mx-auto w-full max-w-6xl px-5 md:px-12";
const h2 = "titre-large text-[30px] leading-[1.08] text-encre md:text-[44px]";

export default function Accueil() {
  const [mensuel, annuel] = ABONNEMENTS;
  const economie = mensuel.prix * 12 - annuel.prix;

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

        {/* Les couleurs du stock : ce qu'on voit dans l'app, expliqué */}
        <section className="bg-encre py-16 text-white md:py-24">
          <div className={`${conteneur} grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16`}>
            <div className="flex flex-col gap-4">
              <h2 className="titre-large text-[30px] leading-[1.08] md:text-[44px]">Un coup d&apos;œil suffit</h2>
              <p className="max-w-md text-lg leading-relaxed text-slate-300">
                Chaque station affiche une couleur pour chaque produit, et l&apos;heure à laquelle elle l&apos;a mise à jour. Vérifiez cette heure avant de partir.
              </p>
            </div>
            <ul className="flex flex-col gap-3">
              {ETATS.map((e) => (
                <li key={e.nom} className="flex flex-col gap-3 rounded-2xl bg-white p-5 text-encre sm:flex-row sm:items-center sm:gap-5">
                  <span className={`inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full px-4 py-2 text-[17px] font-bold sm:w-48 ${e.fond}`}>
                    <span aria-hidden="true" className="relative flex size-3">
                      {e.nom === "Disponible" && <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none ${e.couleur}`} />}
                      <span className={`relative inline-flex size-3 rounded-full ${e.couleur}`} />
                    </span>
                    {e.nom}
                  </span>
                  <span className="text-[17px] leading-relaxed text-gris">{e.texte}</span>
                </li>
              ))}
            </ul>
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

        {/* Abonnement : l'offre à l'année mise en avant, avec l'économie calculée */}
        <section id="abonnement" className="bg-white py-16 md:py-24">
          <div className={`${conteneur} grid items-center gap-10 xl:grid-cols-[0.9fr_1.1fr] xl:gap-16`}>
            <div className="flex flex-col gap-4">
              <h2 className={h2}>Un prix simple, sans surprise</h2>
              <p className="max-w-md text-lg leading-relaxed text-gris">
                Payé par Mobile Money dans l&apos;application. L&apos;abonnement ne se renouvelle pas tout seul : c&apos;est vous qui choisissez de le prolonger.
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              <li className="flex flex-col gap-2 rounded-2xl border-2 border-trait p-7">
                <span className="text-lg font-bold text-gris">Au mois</span>
                <span className="titre-large text-[34px] leading-none whitespace-nowrap [font-stretch:100%]">{formaterPrix(mensuel.prix)}</span>
                <span className="text-gris">pour 30 jours</span>
              </li>
              <li className="flex flex-col gap-2 rounded-2xl border-2 border-encre bg-encre p-7 text-white">
                <span className="text-lg font-bold text-slate-300">À l&apos;année</span>
                <span className="titre-large text-[34px] leading-none whitespace-nowrap [font-stretch:100%]">{formaterPrix(annuel.prix)}</span>
                <span className="text-slate-300">pour 365 jours</span>
                <span className="mt-2 w-fit rounded-full bg-dispo-fond px-3 py-1 text-sm font-bold text-dispo">{formaterPrix(economie)} d&apos;économie</span>
              </li>
            </ul>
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
