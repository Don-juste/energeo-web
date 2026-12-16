import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { ANNEE, CONTACT } from "@/lib/site";

const lien = "lien-nav inline-flex min-h-11 w-fit items-center gap-2.5 text-white hover:text-bleu-clair";

export function Pied() {
  return (
    <footer id="contact" className="bg-encre text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[2fr_1fr_1fr] md:px-12">
        <div className="flex flex-col gap-4">
          <Logo clair />
          <p className="max-w-sm leading-relaxed text-slate-300">
            Les stations-service du Bénin qui ont de l&apos;essence, du gasoil ou du gaz, autour de vous.
          </p>
        </div>
        <div className="flex flex-col">
          <h2 className="mb-1 font-bold">Contact</h2>
          <a href={`mailto:${CONTACT.email}`} className={lien}><Mail className="size-[18px]" aria-hidden="true" />{CONTACT.email}</a>
          <a href={CONTACT.telephoneLien} className={lien}><Phone className="size-[18px]" aria-hidden="true" />{CONTACT.telephoneAffiche}</a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className={lien}><MessageCircle className="size-[18px]" aria-hidden="true" />WhatsApp</a>
        </div>
        <div className="flex flex-col">
          <h2 className="mb-1 font-bold">Informations</h2>
          <Link href="/conditions" className={lien}>Conditions d&apos;utilisation</Link>
          <Link href="/confidentialite" className={lien}>Politique de confidentialité</Link>
          <Link href="/#questions" className={lien}>Questions fréquentes</Link>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10 md:px-12">
        <div className="flex flex-col gap-1.5 border-t border-white/20 pt-6 text-sm text-slate-300">
          <p>Éditeur : ENERGEO, {CONTACT.ville}</p>
          <p>© {ANNEE} ENERGEO</p>
          <p>App Store est une marque d&apos;Apple Inc. Google Play est une marque de Google LLC.</p>
        </div>
      </div>
    </footer>
  );
}
