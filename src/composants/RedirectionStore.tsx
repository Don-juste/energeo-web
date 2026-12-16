"use client";

import { useEffect } from "react";

// Sur téléphone, on part directement vers le bon store. La page reste statique :
// c'est le navigateur qui reconnaît le téléphone, pas le serveur.
export function RedirectionStore({ appStore, googlePlay }: { appStore: string | null; googlePlay: string | null }) {
  useEffect(() => {
    const agent = navigator.userAgent;
    const iphone = /iPhone|iPad|iPod/i.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1);
    const cible = iphone ? appStore : /Android/i.test(agent) ? googlePlay : null;
    if (cible) window.location.replace(cible);
  }, [appStore, googlePlay]);
  return null;
}
