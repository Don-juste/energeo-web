"use client";

import { useEffect, useRef, useState } from "react";

// La vidéo se lance seule, sans le son et en boucle, quand elle arrive à l'écran.
// Si la personne a demandé « réduire les animations », elle ne démarre pas seule : bouton lecture.
export function VideoDemo() {
  const video = useRef<HTMLVideoElement>(null);
  const [mouvementReduit, setMouvementReduit] = useState(false);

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

    // Ne joue que si la vidéo est visible : économise la batterie et les données mobiles.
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

  return (
    <figure className="flex flex-col items-center gap-3">
      <div className="aspect-[9/19] w-full max-w-[240px] overflow-hidden rounded-[2.5rem] border-[10px] border-encre bg-encre md:max-w-[300px]">
        <video
          ref={video}
          src="/demo.mp4"
          poster="/demo-affiche.webp"
          muted
          loop
          playsInline
          preload="metadata"
          controls={mouvementReduit}
          aria-label="Démo ENERGEO : choisir le produit, rechercher, voir la station et ouvrir l'itinéraire"
          className="h-full w-full rounded-[1.9rem] bg-white object-cover"
        />
      </div>
      <figcaption className="text-[15px] text-gris">Démo de l&apos;application, 23 secondes</figcaption>
    </figure>
  );
}
