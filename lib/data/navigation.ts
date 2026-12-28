import { sectionIds } from "@/lib/data/site";

export type NavItem = {
  label: string;
  href: string;
};

export const navigation: NavItem[] = [
  { label: "Projets", href: `#${sectionIds.projects}` },
  { label: "Services", href: `#${sectionIds.expertises}` },
  { label: "Méthode", href: `#${sectionIds.approach}` },
  { label: "Contact", href: `#${sectionIds.contact}` },
];
