import Image, { type StaticImageData } from "next/image";
import choix from "@/images/capture-choix.webp";
import resultats from "@/images/capture-resultats.webp";

function Telephone({ image, alt, classe, prioritaire }: { image: StaticImageData; alt: string; classe: string; prioritaire: boolean }) {
  return (
    <div className={`absolute aspect-[9/19] w-[64%] overflow-hidden rounded-[2.1rem] border-8 border-encre bg-encre ${classe}`}>
      <Image
        src={image}
        alt={alt}
        // L'image la plus visible du haut de page : chargée tout de suite (meilleur LCP).
        priority={prioritaire}
        sizes="(min-width: 900px) 245px, 195px"
        className="h-full w-full rounded-[1.6rem] bg-white object-cover object-top"
      />
    </div>
  );
}

// Deux écrans de l'app côte à côte : on choisit le produit, puis on voit les stations.
export function TelephonesDuo() {
  return (
    <div className="relative mx-auto aspect-[100/150] w-full max-w-[300px] md:max-w-[380px]">
      <Telephone image={choix} alt="Écran ENERGEO « Que cherches-tu ? » : choix entre essence, gasoil et gaz" classe="top-0 left-0" prioritaire={false} />
      <Telephone
        image={resultats}
        alt="Écran de résultats ENERGEO : la station Bénin Pétro, essence disponible, avec le bouton Y aller"
        classe="right-0 bottom-0 shadow-[0_24px_48px_rgba(15,27,45,0.22)]"
        prioritaire
      />
    </div>
  );
}
