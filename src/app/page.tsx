import { Entete } from "@/composants/Entete";
import { Pied } from "@/composants/Pied";
import { TelephonesDuo } from "@/composants/TelephonesDuo";
import { VideoDemo } from "@/composants/VideoDemo";
import { BadgesStores } from "@/composants/BadgesStores";
import { Faq } from "@/composants/Faq";
import { CodeQr } from "@/composants/CodeQr";
import { JsonLd } from "@/composants/JsonLd";
import { ABONNEMENTS, APP_PUBLIEE, formaterPrix, SLOGAN, urlAbsolue } from "@/lib/site";
import { jsonLdAccueil } from "@/lib/seo";

const ETAPES = [
  { titre: "Choisissez le produit", texte: "essence, gasoil ou gaz.", icone: <><path d="M9 6h12" /><path d="M9 12h12" /><path d="M9 18h12" /><path d="M4 6h.01" /><path d="M4 12h.01" /><path d="M4 18h.01" /></> },
  { titre: "Voyez les stations qui en ont", texte: "les plus proches en premier.", icone: <><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></> },
  { titre: "Allez-y", texte: "l'itinéraire s'ouvre en un geste.", icone: <path d="M3 11 22 2l-9 19-2-8-8-2Z" /> },
];

const ATOUTS = [
  { titre: "Fini les tours de stations pour rien", texte: "vous savez avant de partir." },
  { titre: "Un stock tenu par les stations", texte: "chaque station met à jour ce qu'elle a, en un geste." },
  { titre: "L'essence, le gasoil et le gaz", texte: "au même endroit." },
  { titre: "Votre position reste à vous", texte: "elle sert à trouver les stations proches et n'est jamais enregistrée." },
];

function Surtitre({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-extrabold tracking-[0.08em] text-bleu uppercase">{children}</p>;
}

const h2 = "text-[28px] leading-tight font-extrabold tracking-tight text-encre md:text-4xl";
const conteneur = "mx-auto max-w-6xl px-5 md:px-12";

export default function Accueil() {
  return (
    <>
      <JsonLd donnees={jsonLdAccueil()} />
      <Entete />
      <main>
        {/* Haut de page : la promesse et l'app en vrai */}
        <section className="py-14 md:py-24">
          <div className={`${conteneur} grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-14`}>
            <div className="flex flex-col gap-5">
              <h1 className="text-4xl leading-[1.08] font-extrabold tracking-tight md:text-6xl">{SLOGAN}</h1>
              <p className="max-w-xl text-lg leading-relaxed text-gris">
                ENERGEO vous montre les stations-service autour de vous qui ont de l&apos;essence, du gasoil ou du gaz. Le stock est mis à jour par les stations elles-mêmes.
              </p>
            </div>
            <TelephonesDuo />
          </div>
        </section>

        <section id="fonctionnement" className="border-y border-trait bg-white py-14 md:py-24">
          <div className={`${conteneur} grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-14`}>
            <div className="flex flex-col gap-7">
              <div className="flex flex-col gap-2.5">
                <Surtitre>Comment ça marche</Surtitre>
                <h2 className={h2}>Trois gestes pour trouver du carburant</h2>
              </div>
              <ol className="flex flex-col gap-3.5">
                {ETAPES.map((e, i) => (
                  <li key={e.titre} className="flex flex-col gap-3 rounded-box border border-trait bg-fond p-5">
                    <div className="flex items-center gap-3">
                      <span className="grid size-12 place-items-center rounded-xl bg-bleu-clair text-bleu">
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          {e.icone}
                        </svg>
                      </span>
                      <span className="font-bold text-gris">Étape {i + 1}</span>
                    </div>
                    <p className="text-lg leading-snug">
                      <strong>{e.titre}</strong> : {e.texte}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <VideoDemo />
          </div>
        </section>

        <section className="py-14 md:py-24">
          <div className={`${conteneur} flex flex-col gap-8`}>
            <div className="flex flex-col gap-2.5">
              <Surtitre>Pourquoi ENERGEO</Surtitre>
              <h2 className={h2}>Moins de route, moins d&apos;attente</h2>
            </div>
            <ul className="grid gap-4 md:max-w-4xl md:grid-cols-2 md:gap-5">
              {ATOUTS.map((a) => (
                <li key={a.titre} className="flex items-start gap-3.5 rounded-box border border-trait bg-white p-5">
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-bleu text-white">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <p className="text-[17px] leading-relaxed text-gris">
                    <strong className="text-encre">{a.titre}</strong> : {a.texte}
                  </p>
                </li>
              ))}
            </ul>
            <BadgesStores />
          </div>
        </section>

        <section id="abonnement" className="pb-14 md:pb-24">
          <div className={conteneur}>
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-[1.5rem] border border-trait bg-white px-4 py-10 text-center md:px-10">
              <Surtitre>Abonnement</Surtitre>
              <h2 className="sr-only">Prix de l&apos;abonnement</h2>
              <ul className="grid w-full max-w-lg gap-4 sm:grid-cols-2">
                {ABONNEMENTS.map((a) => (
                  <li key={a.prix} className="flex flex-col gap-1 rounded-box border border-trait bg-fond px-4 py-6">
                    <span className="text-4xl font-extrabold tracking-tight">{formaterPrix(a.prix)}</span>
                    <span className="text-lg text-gris">{a.duree}</span>
                  </li>
                ))}
              </ul>
              <p className="max-w-md leading-relaxed text-gris">
                Payé par Mobile Money dans l&apos;application. L&apos;abonnement ne se renouvelle pas tout seul : vous choisissez de le prolonger.
              </p>
              <BadgesStores centre />
            </div>
          </div>
        </section>

        <section id="questions" className="pb-14 md:pb-24">
          <div className={`${conteneur} flex max-w-3xl flex-col gap-7 md:mx-auto`}>
            <div className="flex flex-col gap-2.5">
              <Surtitre>Questions fréquentes</Surtitre>
              <h2 className={h2}>Vos questions, nos réponses</h2>
            </div>
            <Faq />
          </div>
        </section>

        <section id="telecharger" className="pb-16 md:pb-24">
          <div className={conteneur}>
            <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 rounded-[1.5rem] bg-bleu-clair px-5 py-12 md:flex-row md:justify-center md:gap-14">
              <div className="flex flex-col items-center gap-6 text-center">
                <h2 className={h2}>Téléchargez ENERGEO</h2>
                <BadgesStores centre />
                {!APP_PUBLIEE && <p className="font-semibold text-gris">Bientôt disponible sur Android et iPhone.</p>}
              </div>
              {/* Le QR code n'a de sens que sur ordinateur, et seulement quand l'app est publiée. */}
              {APP_PUBLIEE && (
                <div className="hidden flex-col items-center gap-2 md:flex">
                  <div className="rounded-box border border-trait bg-white p-2">
                    <CodeQr adresse={urlAbsolue("/telecharger")} />
                  </div>
                  <p className="text-sm text-gris">Scannez avec votre téléphone</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Pied />
    </>
  );
}
