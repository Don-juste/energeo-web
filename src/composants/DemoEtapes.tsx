"use client";

import { useEffect, useRef, useState } from "react";

// Les trois étapes et la vidéo de démo, reliées :
// l'étape montrée dans la vidéo s'allume, et un clic sur une étape fait sauter la vidéo au bon moment.
// Les secondes viennent de la vidéo elle-même (elle affiche « 1 », « 2 », « 3 » à ces moments).
const ETAPES = [
  { titre: "Choisissez le produit", texte: "Essence, gasoil ou gaz.", debut: 8, fin: 13 },
  { titre: "Voyez les stations qui en ont", texte: "La plus proche d'abord, avec l'heure de la dernière mise à jour.", debut: 13, fin: 17 },
  { titre: "Allez-y", texte: "« Y aller » ouvre l'itinéraire dans Google Maps.", debut: 17, fin: 21 },
];

export function DemoEtapes() {
  const video = useRef<HTMLVideoElement>(null);
  const [mouvementReduit, setMouvementReduit] = useState(false);
  const [temps, setTemps] = useState(0);

  // Lecture automatique, sans son, seulement quand la vidéo est à l'écran et si l'appareil
  // n'a pas demandé « réduire les animations ».
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const requete = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const appliquer = () => {
      setMouvementReduit(requete.matches);
      if (requete.matches || !visible) element.pause();
      else void element.play().catch(() => {});
    };
    const observateur = new IntersectionObserver(([entree]) => {
      visible = entree.isIntersecting;
      appliquer();
    });
    observateur.observe(element);
    requete.addEventListener("change", appliquer);
    return () => {
      observateur.disconnect();
      requete.removeEventListener("change", appliquer);
    };
  }, []);

  const actif = ETAPES.findIndex((e) => temps >= e.debut && temps < e.fin);

  const allerA = (debut: number) => {
    const element = video.current;
    if (!element) return;
    element.currentTime = debut;
    setTemps(debut);
    // Un clic est un geste de la personne : on peut lancer la vidéo, même en « réduire les animations ».
    void element.play().catch(() => {});
    // Sur téléphone, la vidéo est sous les étapes : on l'amène à l'écran si elle n'y est pas.
    const cadre = element.getBoundingClientRect();
    if (cadre.top < 0 || cadre.bottom > window.innerHeight) {
      const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      element.scrollIntoView({ behavior: doux ? "smooth" : "auto", block: "center" });
    }
  };

  return (
    <div className="grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
      <div className="flex flex-col gap-10">
        <h2 className="titre-large text-[30px] leading-[1.08] text-encre md:text-[44px]">Trois gestes pour trouver du carburant</h2>
        <ol className="flex flex-col">
          {ETAPES.map((e, i) => {
            const estActif = i === actif;
            const avancement = estActif ? Math.min(1, (temps - e.debut) / (e.fin - e.debut)) : 0;
            return (
              <li key={e.titre} aria-current={estActif ? "step" : undefined} className="relative border-t border-trait last:border-b">
                <button
                  type="button"
                  onClick={() => allerA(e.debut)}
                  className={`grid w-full cursor-pointer grid-cols-[4.5rem_1fr] gap-x-4 py-6 text-left transition-opacity duration-300 motion-reduce:transition-none md:grid-cols-[6rem_1fr] ${actif === -1 || estActif ? "opacity-100" : "opacity-55 hover:opacity-85"}`}
                >
                  <span aria-hidden="true" className={`titre-large text-[56px] leading-none transition-colors duration-300 md:text-[72px] ${estActif ? "text-bleu" : "text-bleu/70"}`}>
                    {i + 1}
                  </span>
                  <span className="flex flex-col gap-1.5 pt-1">
                    <span className="text-xl font-extrabold text-encre md:text-2xl">{e.titre}</span>
                    <span className="text-[17px] leading-relaxed text-gris">{e.texte}</span>
                    <span className="sr-only">Voir cette étape dans la vidéo</span>
                  </span>
                </button>
                {/* La barre avance au rythme de la vidéo sous l'étape montrée */}
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] bg-bleu transition-[width] duration-300 ease-linear motion-reduce:transition-none" style={{ width: `${avancement * 100}%` }} />
              </li>
            );
          })}
        </ol>
      </div>

      <figure className="flex flex-col items-center gap-3">
        <div className="aspect-[9/19] w-full max-w-[240px] overflow-hidden rounded-[2.5rem] border-[10px] border-encre bg-encre md:max-w-[280px]">
          <video
            ref={video}
            src="/demo.mp4"
            poster="/demo-affiche.webp"
            muted
            loop
            playsInline
            preload="metadata"
            controls={mouvementReduit}
            onTimeUpdate={(evenement) => setTemps(evenement.currentTarget.currentTime)}
            aria-label="Démo ENERGEO : choisir le produit, voir les stations, ouvrir l'itinéraire"
            className="h-full w-full rounded-[1.9rem] bg-white object-cover"
          />
        </div>
        <figcaption className="max-w-[280px] text-center text-[15px] leading-snug text-gris">Démo de l&apos;application, 23 secondes. Cliquez sur une étape pour la revoir.</figcaption>
      </figure>
    </div>
  );
}
