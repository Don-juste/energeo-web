"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import type { Lien } from "./Entete";

// Menu du téléphone et de la tablette : il se ferme dès qu'on choisit un lien.
// Le panneau est plus opaque que la barre : un flou ne marche pas dans un élément déjà flouté,
// et le texte de la page, derrière, gênerait la lecture.
export function MenuMobile({ navigation }: { navigation: Lien[] }) {
  const [ouvert, setOuvert] = useState(false);
  const Icone = ouvert ? X : Menu;
  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOuvert((o) => !o)}
        aria-expanded={ouvert}
        aria-controls="menu-mobile"
        aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
        className="btn btn-square btn-ghost size-11 rounded-full border border-white/70 bg-white/60"
      >
        <Icone className="size-[22px]" aria-hidden="true" />
      </button>
      {ouvert && (
        <nav id="menu-mobile" aria-label="Menu principal" className="verre absolute inset-x-0 top-full mt-2 rounded-3xl bg-white/95 px-5 py-2">
          <ul className="flex flex-col">
            {navigation.map((l) => (
              <li key={l.href} className="border-b border-encre/10 last:border-0">
                <Link href={l.href} onClick={() => setOuvert(false)} className="flex min-h-12 items-center text-lg font-semibold text-encre hover:text-bleu">
                  {l.texte}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
