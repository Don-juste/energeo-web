import { Entete } from "./Entete";
import { Pied } from "./Pied";

// Mise en page commune aux textes légaux : une colonne étroite, lisible sur téléphone.
export function PageLegale({ titre, miseAJour, intro, children }: { titre: string; miseAJour: string; intro?: string; children: React.ReactNode }) {
  return (
    <>
      <Entete />
      <main className="mx-auto flex max-w-3xl flex-col gap-9 px-5 pt-32 pb-12 md:pt-36 md:pb-16">
        <header className="flex flex-col gap-3">
          <h1 className="text-4xl leading-tight font-extrabold tracking-tight md:text-5xl">{titre}</h1>
          {intro && <p className="text-lg leading-relaxed text-gris">{intro}</p>}
          <p className="text-sm text-gris">Dernière mise à jour : {miseAJour}</p>
        </header>
        {children}
      </main>
      <Pied />
    </>
  );
}

export function Partie({ titre, children }: { titre: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 leading-relaxed text-gris [&_strong]:text-encre">
      <h2 className="text-2xl font-extrabold text-encre">{titre}</h2>
      {children}
    </section>
  );
}

export function Liste({ elements }: { elements: React.ReactNode[] }) {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 marker:text-bleu">
      {elements.map((e, i) => (
        <li key={i}>{e}</li>
      ))}
    </ul>
  );
}
