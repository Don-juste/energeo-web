import Link from "next/link";
import { Download } from "lucide-react";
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
// La barre flotte au-dessus de la page (verre liquide) : la marge négative laisse le contenu passer dessous.
export function Entete() {
  return (
    <div className="sticky top-3 z-30 -mb-[76px] px-3 md:top-4 md:px-6">
      <header className="verre mx-auto flex max-w-6xl items-center gap-3 rounded-full py-2 ps-4 pe-2 md:ps-6">
        <Link href="/" aria-label="ENERGEO, accueil" className="flex min-h-11 items-center">
          <Logo />
        </Link>
        <div className="flex-1" />
        <nav aria-label="Menu principal" className="hidden items-center gap-6 lg:flex">
          {NAVIGATION.map((l) => (
            <Link key={l.href} href={l.href} className="lien-nav py-1 text-[15px] font-semibold text-encre hover:text-bleu">
              {l.texte}
            </Link>
          ))}
        </nav>
        {/* /telecharger reconnaît le téléphone et ouvre directement le bon store (sur ordinateur : les deux badges).
            Sur petit écran, l'icône seule : le nom reste lu par les lecteurs d'écran. */}
        <Link href="/telecharger" className="btn btn-primary min-h-11 gap-2 rounded-full px-5 max-sm:size-11 max-sm:px-0 lg:ml-4">
          <Download className="icone-descend size-[18px]" aria-hidden="true" />
          <span className="max-sm:sr-only">Télécharger</span>
        </Link>
        <MenuMobile navigation={NAVIGATION} />
      </header>
    </div>
  );
}
