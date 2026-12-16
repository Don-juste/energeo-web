import { ABONNEMENTS, CONTACT, formaterPrix } from "./site";

// Les questions servent deux fois : affichées sur la page, et décrites à Google et aux IA (JSON-LD).
// Texte simple uniquement : il est repris tel quel dans les données structurées.
export const QUESTIONS: { question: string; reponse: string }[] = [
  {
    question: "Quelle application permet de savoir quelle station a de l'essence au Bénin\u00a0?",
    reponse:
      "ENERGEO. Elle montre les stations autour de vous qui ont de l'essence, du gasoil ou du gaz, avec un stock mis à jour par les stations.",
  },
  {
    question: "Le stock affiché est-il fiable\u00a0?",
    reponse:
      "Chaque station met à jour son stock elle-même, et l'heure de la dernière mise à jour est affichée. Les utilisateurs peuvent signaler une erreur depuis l'app. Vérifiez cette heure avant de partir.",
  },
  {
    question: "Combien coûte ENERGEO\u00a0?",
    reponse: `${formaterPrix(ABONNEMENTS[0].prix)} pour 30 jours ou ${formaterPrix(ABONNEMENTS[1].prix)} pour un an, payés par Mobile Money. L'abonnement ne se renouvelle pas tout seul.`,
  },
  {
    question: "Ma position est-elle enregistrée\u00a0?",
    reponse: "Non. Elle sert seulement à trouver les stations proches de vous, pendant la recherche.",
  },
  {
    question: "ENERGEO marche-t-il sur iPhone\u00a0?",
    reponse: "Oui, sur Android et sur iPhone.",
  },
  {
    question: "Dans quelles villes\u00a0?",
    reponse: "Partout au Bénin, là où des stations sont inscrites sur ENERGEO.",
  },
  {
    question: "Comment supprimer mon compte\u00a0?",
    reponse: "Dans l'app : onglet Compte, puis Supprimer mon compte, avec votre mot de passe. La suppression est immédiate et définitive.",
  },
  {
    question: "Comment contacter l'équipe\u00a0?",
    reponse: `Par WhatsApp ou téléphone au ${CONTACT.telephoneAffiche}, ou par e-mail à ${CONTACT.email}.`,
  },
];
