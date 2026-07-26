import type { StatutVerdict } from "@/lib/geo"

/*
 * Tout le rendu dépendant du statut, en un seul endroit : le libellé du
 * tampon sert aussi de titre d'onglet et de texte de partage, il ne peut pas
 * vivre à l'intérieur d'un composant.
 */
export const RENDU: Record<
  StatutVerdict,
  { tampon: string; encre: string; diagnostic: (distanceKm: number) => string }
> = {
  "dans-le-vide": {
    tampon: "Vous êtes dans le vide",
    encre: "text-success",
    diagnostic: (d) =>
      `Vous êtes en plein dans la diagonale du vide, à environ ${d} km du bord le plus proche. Profitez du calme.`,
  },
  "hors-du-vide": {
    tampon: "Vous n'êtes pas dans le vide",
    encre: "text-destructive",
    diagnostic: (d) =>
      `Vous êtes en dehors de la diagonale, à environ ${d} km du vide le plus proche. Courage.`,
  },
  "vide-insulaire": {
    tampon: "Vide insulaire, régime spécial",
    encre: "text-primary",
    diagnostic: () =>
      "La diagonale ne traverse pas la mer. Le service vous classe en vide insulaire : régime autonome, hors barème continental, non négociable.",
  },
  "hors-france": {
    tampon: "Hors France métropolitaine",
    encre: "text-muted-foreground",
    diagnostic: () =>
      "Le vide français ne s'applique pas ici. Vous avez peut-être un vide local.",
  },
}
