import { ABONNEMENTS, CONTACT, DESCRIPTION, LIENS_STORES, NOM, urlAbsolue } from "./site";
import { QUESTIONS } from "./questions";

// Données structurées : elles disent à Google et aux IA, sans ambiguïté, ce qu'est ENERGEO.
// Seulement des faits vérifiables : pas de note, pas d'avis inventés.

export function jsonLdAccueil() {
  const organisation = {
    "@type": "Organization",
    "@id": urlAbsolue("/#organisation"),
    name: NOM,
    url: urlAbsolue("/"),
    logo: urlAbsolue("/icon.png"),
    email: CONTACT.email,
    telephone: CONTACT.telephoneLien.replace("tel:", ""),
    address: { "@type": "PostalAddress", addressLocality: "Abomey-Calavi", addressCountry: "BJ" },
  };

  const application = {
    "@type": "MobileApplication",
    "@id": urlAbsolue("/#application"),
    name: NOM,
    description: DESCRIPTION,
    operatingSystem: "Android, iOS",
    applicationCategory: "TravelApplication",
    inLanguage: "fr",
    areaServed: { "@type": "Country", name: "Bénin" },
    publisher: { "@id": urlAbsolue("/#organisation") },
    offers: ABONNEMENTS.map((a) => ({
      "@type": "Offer",
      price: a.prix,
      priceCurrency: "XOF",
      description: `Abonnement de ${a.jours} jours`,
    })),
    ...(LIENS_STORES.appStore || LIENS_STORES.googlePlay
      ? { sameAs: [LIENS_STORES.appStore, LIENS_STORES.googlePlay].filter(Boolean) }
      : {}),
  };

  const faq = {
    "@type": "FAQPage",
    mainEntity: QUESTIONS.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.reponse },
    })),
  };

  return { "@context": "https://schema.org", "@graph": [organisation, application, faq] };
}
