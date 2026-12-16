import type { Metadata } from "next";
import Link from "next/link";
import { Liste, PageLegale, Partie } from "@/composants/PageLegale";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Les données que l'application ENERGEO garde, pourquoi, combien de temps, et comment les effacer.",
  alternates: { canonical: "/confidentialite" },
};

const DONNEES = [
  {
    qui: "Client",
    donnees: "Numéro de téléphone ; mot de passe (gardé uniquement sous forme chiffrée, personne ne peut le lire) ; date d'inscription ; dernière connexion ; date de fin de l'abonnement ; historique des paiements (montant, date, statut, référence FedaPay)",
    pourquoi: "Créer votre compte, vous connecter, gérer votre abonnement",
  },
  {
    qui: "Client qui signale une station",
    donnees: "Motif du signalement, commentaire facultatif, date, station concernée et votre compte",
    pourquoi: "Permettre à l'équipe de vérifier l'information. Seuls les administrateurs voient les signalements ; la station ne sait pas qui a signalé",
  },
  {
    qui: "Station",
    donnees: "Adresse e-mail ; mot de passe chiffré ; nom de la station ; position GPS de la station, prise sur place à l'inscription ; produits vendus et état du stock",
    pourquoi: "Montrer la station aux clients et pouvoir la contacter",
  },
  {
    qui: "Administrateur",
    donnees: "Adresse e-mail, mot de passe chiffré, journal de ses actions",
    pourquoi: "Gérer le service, garder une trace de qui a fait quoi",
  },
  {
    qui: "Téléphone",
    donnees: "Un identifiant technique de notification (Firebase)",
    pourquoi: "Vous envoyer les notifications : fin d'abonnement, décision sur une station, rappel de mise à jour du stock",
  },
  {
    qui: "Tous",
    donnees: "Des chiffres par jour, sans nom ni numéro (nombre de connexions, de recherches, d'inscriptions)",
    pourquoi: "Suivre l'usage du service",
  },
];

const PRESTATAIRES = [
  { nom: "Render", role: "Hébergement du service" },
  { nom: "Neon", role: "Base de données" },
  { nom: "Google (Firebase, Google Fonts)", role: "Envoi des notifications sur les téléphones ; police de caractères de l'application" },
  { nom: "FedaPay", role: "Paiement de l'abonnement par Mobile Money" },
  { nom: "OpenStreetMap", role: "Carte affichée lors de l'inscription d'une station (reçoit l'adresse IP du téléphone et la zone affichée)" },
  { nom: "WhatsApp", role: "Seulement si vous choisissez de contacter l'équipe par WhatsApp" },
  { nom: "Netlify", role: "Hébergement de ce site (voir « Ce site » plus bas)" },
];

const email = <a href={`mailto:${CONTACT.email}`} className="link text-bleu">{CONTACT.email}</a>;

export default function Confidentialite() {
  return (
    <PageLegale
      titre="Politique de confidentialité"
      miseAJour="17 décembre 2026"
      intro="Cette politique explique quelles données l'application ENERGEO garde sur vous, pourquoi, combien de temps, et comment les effacer."
    >
      <Partie titre="Qui est responsable">
        <p>ENERGEO, {CONTACT.ville}.</p>
        <p>
          Contact : {email} · <a href={CONTACT.telephoneLien} className="link text-bleu">{CONTACT.telephoneAffiche}</a> (appel et WhatsApp).
        </p>
      </Partie>

      <Partie titre="Les données gardées">
        {/* Une carte par ligne : un tableau à trois colonnes serait illisible sur téléphone. */}
        <ul className="flex flex-col gap-3">
          {DONNEES.map((d) => (
            <li key={d.qui} className="flex flex-col gap-2 rounded-box border border-trait bg-white p-5">
              <h3 className="text-lg font-bold text-encre">{d.qui}</h3>
              <p><strong>Données : </strong>{d.donnees}</p>
              <p><strong>Pourquoi : </strong>{d.pourquoi}</p>
            </li>
          ))}
        </ul>
      </Partie>

      <Partie titre="Votre position">
        <p>
          <strong>Client :</strong> quand vous cherchez du carburant, l&apos;application envoie la position de votre téléphone pour trouver les stations les plus proches. Cette position sert seulement à calculer les distances pendant la recherche. Elle n&apos;est pas enregistrée sur nos serveurs et n&apos;apparaît pas dans nos journaux techniques.
        </p>
        <p>
          <strong>Station :</strong> à l&apos;inscription, la position est prise par le GPS du téléphone, à l&apos;entrée de la station. C&apos;est la seule position enregistrée : elle permet aux clients de s&apos;y rendre.
        </p>
        <p>Le bouton « Y aller » ouvre Google Maps sur votre téléphone : à partir de là, Google applique ses propres règles.</p>
      </Partie>

      <Partie titre="Ce qui reste sur votre téléphone">
        <p>
          L&apos;application garde sur votre téléphone, de façon chiffrée, votre session et les informations de votre compte, pour vous éviter de vous reconnecter. Elles sont effacées à la déconnexion. Pendant un paiement, la référence du paiement y est gardée au plus 24 heures, pour le vérifier si l&apos;application est fermée.
        </p>
      </Partie>

      <Partie titre="Ce que nous ne faisons pas">
        <Liste
          elements={[
            "Nous ne vendons pas vos données et ne les donnons pas à des annonceurs.",
            "Nous ne gardons ni votre historique de recherches, ni les stations que vous avez consultées.",
            "Nous ne gardons pas votre mot de passe en clair et ne pouvons pas vous le dire : en cas d'oubli, l'équipe vous donne un mot de passe temporaire que vous changez ensuite.",
            "Nous ne recevons pas votre numéro Mobile Money : vous le saisissez directement sur la page de paiement de FedaPay.",
          ]}
        />
      </Partie>

      <Partie titre="Combien de temps">
        <Liste
          elements={[
            "Votre compte et ses données restent tant que vous l'utilisez.",
            "Vous pouvez supprimer votre compte à tout moment dans l'application (onglet Compte, avec votre mot de passe). La suppression est immédiate et définitive : numéro ou e-mail, abonnement, historique des paiements, stock et appareils de notification sont effacés. FedaPay conserve de son côté la trace des transactions, comme la loi l'y oblige.",
            "Votre connexion dure 90 jours si vous vous servez de l'application, puis vous devez vous reconnecter. Vos appareils de notification sont retirés quand vous vous déconnectez.",
            "Le journal des administrateurs ne contient aucun numéro ni e-mail de client ou de station : seulement le type d'action et un numéro interne.",
          ]}
        />
      </Partie>

      <Partie titre="Vos droits">
        <p>
          Vous pouvez demander à voir, corriger ou effacer vos données, ou vous opposer à leur utilisation, en écrivant à {email}. Nous répondons sous 30 jours. La suppression du compte est aussi possible seul, dans l&apos;application. Au Bénin, vous pouvez aussi saisir l&apos;Autorité de protection des données à caractère personnel (APDP) si vous pensez que vos droits ne sont pas respectés.
        </p>
      </Partie>

      <Partie titre="Qui voit vos données">
        <p>Seuls les administrateurs du service y ont accès, pour gérer les comptes et répondre aux demandes. Nous utilisons des prestataires techniques qui peuvent être situés hors du Bénin :</p>
        <ul className="flex flex-col divide-y divide-trait rounded-box border border-trait bg-white">
          {PRESTATAIRES.map((p) => (
            <li key={p.nom} className="flex flex-col gap-0.5 px-5 py-3 sm:flex-row sm:gap-4">
              <strong className="shrink-0 sm:w-56">{p.nom}</strong>
              <span>{p.role}</span>
            </li>
          ))}
        </ul>
        <p>Nous ne communiquons vos données à une autorité que si la loi l&apos;exige.</p>
      </Partie>

      <Partie titre="Ce site">
        <p>
          Le site que vous lisez ne demande aucun compte, ne dépose aucun cookie et ne mesure pas les visites. Il est hébergé par Netlify, qui enregistre, comme tout hébergeur, l&apos;adresse IP et la page demandée dans ses journaux techniques, pour la sécurité et le bon fonctionnement du site. Les liens WhatsApp, e-mail et des stores ouvrent ces services, qui appliquent leurs propres règles.
        </p>
      </Partie>

      <Partie titre="Sécurité">
        <p>
          Les mots de passe sont chiffrés de façon irréversible. Les échanges passent par une connexion sécurisée (HTTPS). Le nombre d&apos;essais de connexion est limité. Les administrateurs ont chacun leur compte et leurs actions sont notées. Aucun système n&apos;est parfait : si une fuite de données nous touchait, nous préviendrions les personnes concernées et l&apos;autorité compétente.
        </p>
      </Partie>

      <Partie titre="Âge minimum">
        <p>L&apos;application est réservée aux personnes de 18 ans et plus.</p>
      </Partie>

      <Partie titre="Changements">
        <p>
          Si cette politique change de façon importante, nous vous prévenons dans l&apos;application avant qu&apos;elle s&apos;applique. La date de mise à jour est en haut de cette page. Voir aussi les{" "}
          <Link href="/conditions" className="link text-bleu">conditions d&apos;utilisation</Link>.
        </p>
      </Partie>
    </PageLegale>
  );
}
