"use client";

import Link from "next/link";
import { useState } from "react";
import type { Lien } from "./Entete";

// Menu du téléphone : il se ferme dès qu'on choisit un lien.
export function MenuMobile({ navigation }: { navigation: Lien[] }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOuvert((o) => !o)}
        aria-expanded={ouvert}
        aria-controls="menu-mobile"
        aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
        className="btn btn-square btn-ghost size-11 border border-trait bg-white"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          {ouvert ? (
            <>
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </>
          ) : (
            <>
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </>
          )}
        </svg>
      </button>
      {ouvert && (
        <nav id="menu-mobile" aria-label="Menu principal" className="absolute inset-x-0 top-full border-b border-trait bg-fond px-5 pb-4">
          <ul className="flex flex-col">
            {navigation.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOuvert(false)} className="flex min-h-12 items-center border-b border-trait text-lg font-semibold text-encre">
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
