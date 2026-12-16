import Image from "next/image";
import Link from "next/link";
import badgeAppStore from "@/images/badge-app-store.png";
import badgeGooglePlay from "@/images/badge-google-play.png";
import { LIENS_STORES } from "@/lib/site";

// Tant qu'un store n'a pas de lien, son badge mène à /telecharger, qui affiche « Bientôt disponible ».
export function BadgesStores({ centre = false }: { centre?: boolean }) {
  const badges = [
    { image: badgeAppStore, lien: LIENS_STORES.appStore, nom: "l'App Store" },
    { image: badgeGooglePlay, lien: LIENS_STORES.googlePlay, nom: "Google Play" },
  ];
  return (
    <div className={`flex flex-wrap gap-3 ${centre ? "justify-center" : ""}`}>
      {badges.map((b) => {
        const image = <Image src={b.image} alt="" height={48} className="h-11 w-auto sm:h-12" />;
        const etiquette = `Télécharger ENERGEO sur ${b.nom}`;
        return b.lien ? (
          <a key={b.nom} href={b.lien} target="_blank" rel="noopener noreferrer" aria-label={etiquette} className="block rounded-xl">
            {image}
          </a>
        ) : (
          <Link key={b.nom} href="/telecharger" aria-label={etiquette} className="block rounded-xl">
            {image}
          </Link>
        );
      })}
    </div>
  );
}
