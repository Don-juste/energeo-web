import Link from "next/link";
import { Logo } from "./Logo";
import { MenuMobile } from "./MenuMobile";

export type Lien = { href: string; texte: string };

// Les ancres pointent vers les sections de l'accueil : depuis une autre page, « /#… » y ramène.
const NAVIGATION: Lien[] = [
  { href: "/#fonctionnement", texte: "Comment ça marche" },
  { href: "/#abonnement", texte: "Abonnement" },
  { href: "/#questions", texte: "Questions" },
  { href: "/#contact", texte: "Contact" },
];

// Composant serveur : seul le petit MenuMobile part dans le navigateur.
export function Entete() {
  return (
    <header className="sticky top-0 z-20 border-b border-trait bg-fond/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-2.5 md:px-12">
        <Link href="/" aria-label="ENERGEO, accueil" className="flex min-h-11 items-center">
          <Logo />
        </Link>
        <div className="flex-1" />
        <nav aria-label="Menu principal" className="hidden gap-1 md:flex">
          {NAVIGATION.map((l) => (
            <Link key={l.href} href={l.href} className="flex min-h-11 items-center px-3 text-[15px] font-semibold text-encre hover:text-bleu">
              {l.texte}
            </Link>
          ))}
        </nav>
        <Link href="/#telecharger" className="btn btn-primary min-h-11 md:hidden">
          Télécharger
        </Link>
        <MenuMobile navigation={NAVIGATION} />
      </div>
    </header>
  );
}
