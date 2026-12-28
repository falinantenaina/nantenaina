export const site = {
  firstName: "Nantenaina",
  fullName: "Nantenaina Ranaivojaona",
  role: "Développeur Web Full Stack",
} as const;

export const contact = {
  email: "contact@nantenaina.com",
  linkedin: "https://www.linkedin.com/in/falinantenaina-ranaivojaona-42ba8133b",
  github: "https://github.com/falinantenaina",
  portfolio: "https://nantenaina.com",
} as const;

export const sectionIds = {
  hero: "accueil",
  expertises: "services",
  projects: "projets",
  approach: "approche",
  about: "a-propos",
  contact: "contact",
} as const;

export const hero = {
  description:
    "Développeur web Full Stack freelance. Je construis des sites et des applications pour les entreprises, de l’interface jusqu’à la base de données.",
  cta: "Démarrer un projet",
  secondaryCta: "Voir mes projets",
  location: "Basé à Antananarivo, je travaille à distance.",
  since: "J’écris du code depuis 2019.",
} as const;

export const about = {
  title:
    "Je ne livre pas des démos techniques. Je livre des outils qui tiennent la route.",
  paragraphs: [
    "Je m’appelle Nantenaina Ranaivojaona. J’écris du code depuis 2019, d’abord en entreprise, puis en indépendant. Cette expérience m’a appris qu’un bon outil se juge à ce qu’il change dans le quotidien de ceux qui l’utilisent, pas au nombre de bibliothèques qu’il contient.",
    "Votre métier, vos contraintes, vos habitudes de travail : c’est le point de départ. Mon rôle est de les traduire en un outil clair et durable, que votre équipe comprendra encore dans six mois.",
    "Vous échangez directement avec moi : j’explique mes choix, je montre l’avancement au fil des étapes, et je reste joignable après la mise en ligne.",
  ],
  quote:
    "Mieux vaut un outil simple qui tourne, qu’une architecture impressionnante qu’on n’ose plus toucher.",
} as const;

export const approach = {
  title: "Comment ça se passe",
  steps: [
    {
      title: "Cadrer le besoin",
      description:
        "On échange sur votre activité, vos contraintes et vos délais. Objectif : un périmètre clair, sans surprise en cours de route.",
    },
    {
      title: "Montrer une première version",
      description:
        "Je livre un prototype rapidement pour valider la direction avant d’investir du temps et du budget.",
    },
    {
      title: "Développer par étapes",
      description:
        "Vous voyez l’avancement régulièrement et on ajuste ensemble au fil de l’eau, plutôt qu’en fin de course.",
    },
    {
      title: "Livrer et accompagner",
      description:
        "Mise en ligne, prise en main, et je reste disponible pour les évolutions de votre outil.",
    },
  ],
} as const;
