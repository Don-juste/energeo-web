import type { Metadata } from "next";
import Link from "next/link";
import { Liste, PageLegale, Partie } from "@/composants/PageLegale";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Conditions d'utilisation",
  description: "Les règles d'utilisation de l'application ENERGEO : compte, abonnement, stations et responsabilités.",
  alternates: { canonical: "/conditions" },
};

const email = <a href={`mailto:${CONTACT.email}`} className="link text-bleu">{CONTACT.email}</a>;

export default function Conditions() {
  return (
    <PageLegale titre="Conditions d'utilisation" miseAJour="17 décembre 2026">
      <Partie titre="Le service">
        <p>
          ENERGEO aide le client à trouver une station qui a l&apos;essence, le gasoil ou le gaz dont il a besoin, de la plus proche à la plus éloignée. Les stations indiquent elles-mêmes leur stock avec trois états : disponible (vert), bientôt épuisé (orange), épuisé (rouge). Les stations épuisées ne sont pas affichées aux clients.
        </p>
        <p>
          Le service est édité par ENERGEO, {CONTACT.ville}. Contact : {email} · <a href={CONTACT.telephoneLien} className="link text-bleu">{CONTACT.telephoneAffiche}</a> (appel et WhatsApp).
        </p>
        <p>
          Dans ce texte, le <strong>client</strong> est la personne qui cherche de l&apos;essence, du gasoil ou du gaz avec l&apos;application, et la <strong>station</strong> est le point de vente qui indique son stock.
        </p>
      </Partie>

      <Partie titre="Une information donnée par les stations">
        <p>
          L&apos;état du stock vient des stations, pas de nous. Il peut être faux ou dépassé, surtout si l&apos;heure de la dernière mise à jour est ancienne. Nous ne garantissons pas qu&apos;une station aura vraiment du carburant à votre arrivée et nous ne sommes pas responsables d&apos;un trajet inutile. Vérifiez l&apos;heure affichée avant de partir.
        </p>
      </Partie>

      <Partie titre="Votre compte">
        <Liste
          elements={[
            "Vous vous inscrivez avec votre numéro de téléphone (client) ou votre e-mail (station) et un mot de passe. Les informations que vous donnez doivent être exactes.",
            "Votre compte est personnel. Gardez votre mot de passe secret et ne le partagez pas.",
            "Une seule connexion est active par compte : vous connecter sur un nouveau téléphone déconnecte l'ancien.",
            "Vous pouvez supprimer votre compte à tout moment dans l'application. La suppression est définitive.",
            "L'application est réservée aux personnes de 18 ans et plus.",
          ]}
        />
      </Partie>

      <Partie titre="L'abonnement">
        <Liste
          elements={[
            <>La recherche de stations demande un abonnement, au choix : <strong>500 FCFA pour 30 jours</strong> ou <strong>5 000 FCFA pour 365 jours</strong>, payé par Mobile Money via FedaPay.</>,
            "Vous voyez le prix et la date de fin dans l'application avant de payer. Les frais du service de paiement sont compris dans le prix : vous payez le prix affiché, rien de plus.",
            "L'abonnement ne se renouvelle pas tout seul. Si les notifications sont autorisées, vous êtes prévenu avant la fin et vous choisissez de renouveler.",
            "L'abonnement est activé uniquement quand FedaPay confirme le paiement à notre serveur.",
            "Aucun remboursement n'est accordé une fois l'abonnement activé, sauf si la loi l'impose.",
          ]}
        />
      </Partie>

      <Partie titre="Les stations">
        <Liste
          elements={[
            "Une station s'inscrit avec un code d'invitation donné par l'équipe. L'inscription est gratuite. La station n'apparaît aux clients qu'après approbation.",
            "La position de la station est prise sur place, à l'entrée de la station, puis vérifiée par l'équipe.",
            "La station s'engage à ne vendre que les produits qu'elle indique et à mettre son stock à jour honnêtement.",
            "Nous pouvons refuser, suspendre ou retirer une station dont les informations sont fausses de façon répétée ou qui abuse du service.",
          ]}
        />
      </Partie>

      <Partie titre="Ce qui est interdit">
        <Liste
          elements={[
            "Donner volontairement de fausses informations de stock.",
            "Faire de faux signalements sur une station.",
            "Essayer d'entrer dans un compte qui n'est pas le sien, ou de contourner les protections du service.",
            "Envoyer un très grand nombre de requêtes pour perturber le service ou copier ses données.",
            "Revendre ou partager un abonnement.",
          ]}
        />
        <p>Nous pouvons bloquer ou supprimer un compte qui ne respecte pas ces règles, avec ou sans prévenir si la sécurité du service est en jeu.</p>
      </Partie>

      <Partie titre="Disponibilité et responsabilité">
        <p>
          Nous faisons le maximum pour que le service fonctionne, mais il peut être interrompu (maintenance, panne d&apos;un prestataire, réseau mobile). Dans les limites permises par la loi, notre responsabilité est limitée au montant de l&apos;abonnement en cours. Cela ne limite pas les droits que la loi vous donne.
        </p>
      </Partie>

      <Partie titre="Vos données">
        <p>
          La <Link href="/confidentialite" className="link text-bleu">politique de confidentialité</Link> explique les données gardées, leur durée et vos droits.
        </p>
      </Partie>

      <Partie titre="Changements et loi applicable">
        <p>
          Nous pouvons modifier ces conditions. En cas de changement important, vous êtes prévenu dans l&apos;application avant qu&apos;il s&apos;applique, et continuer à utiliser le service vaut acceptation. Ces conditions sont régies par le droit du Bénin. En cas de litige, les tribunaux d&apos;Abomey-Calavi sont compétents, après une tentative de solution amiable via {email}.
        </p>
      </Partie>
    </PageLegale>
  );
}
