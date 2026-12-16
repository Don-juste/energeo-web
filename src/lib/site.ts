// Tout ce qui décrit ENERGEO, à un seul endroit : une valeur à changer = une ligne à changer.

export const NOM = "ENERGEO";

// Année du build, pour le « © » du pied de page.
export const ANNEE = new Date().getFullYear();

export const SLOGAN = "Trouvez du carburant, même en cas de pénurie.";

export const DESCRIPTION =
  "ENERGEO montre les stations-service du Bénin qui ont de l'essence, du gasoil ou du gaz, de la plus proche à la plus éloignée. Le stock est mis à jour par les stations elles-mêmes.";

export const CONTACT = {
  email: "floriasseda@gmail.com",
  telephoneAffiche: "+229\u00a001\u00a052\u00a092\u00a032\u00a064", // espaces insécables : le numéro ne se coupe pas
  telephoneLien: "tel:+2290152923264",
  whatsapp: "https://wa.me/2290152923264",
  ville: "Abomey-Calavi, Bénin",
} as const;

export const ABONNEMENTS = [
  { prix: 500, duree: "par mois", jours: 30 },
  { prix: 5000, duree: "par an", jours: 365 },
] as const;

// Liens des stores : null tant que l'app n'est pas publiée.
// Le jour de la publication, colle les deux adresses ici : les boutons, la page /telecharger
// et le QR code se mettent à jour tout seuls au prochain déploiement.
export const LIENS_STORES: { appStore: string | null; googlePlay: string | null } = {
  appStore: null, // ex. "https://apps.apple.com/bj/app/energeo/id123456789"
  googlePlay: null, // ex. "https://play.google.com/store/apps/details?id=com.energeo.app"
};

export const APP_PUBLIEE = LIENS_STORES.appStore !== null || LIENS_STORES.googlePlay !== null;

// Adresse publique du site, lue au build (variable SITE_URL sur Netlify).
// Pas un secret : elle sert aux liens absolus (partage WhatsApp, sitemap, Google).
export function urlSite(): URL {
  const brute = process.env.SITE_URL;
  if (!brute) throw new Error("SITE_URL manque : ajoute-la dans .env.local (local) ou dans Netlify (production).");
  if (brute.endsWith("/")) throw new Error("SITE_URL ne doit pas finir par « / ».");
  return new URL(brute);
}

export function urlAbsolue(chemin: string): string {
  return new URL(chemin, urlSite()).toString();
}

export function formaterPrix(prix: number): string {
  // 5 000 avec une espace fine insécable, comme en français.
  return `${new Intl.NumberFormat("fr-FR").format(prix)}\u00a0FCFA`;
}
