/**
 * constants.js
 * Constantes partagées par toute l'application.
 */

// Clé sous laquelle la configuration est enregistrée dans le localStorage
export const STORAGE_KEY = "ged-dashboard-config";

// Couleur de fond par défaut d'un module
export const DEFAULT_COLOR = "#ffffff";

// Palette de couleurs proposée dans le panneau de configuration.
// Ce sont uniquement des teintes claires : le texte reste donc toujours lisible.
export const COLORS = [
  { name: "Blanc", value: "#ffffff" },
  { name: "Gris", value: "#e2e8f0" },
  { name: "Bleu", value: "#dbeafe" },
  { name: "Cyan", value: "#cffafe" },
  { name: "Vert", value: "#dcfce7" },
  { name: "Jaune", value: "#fef9c3" },
  { name: "Orange", value: "#ffedd5" },
  { name: "Rouge", value: "#fee2e2" },
  { name: "Rose", value: "#fce7f3" },
  { name: "Violet", value: "#ede9fe" },
];

// Liste des statuts possibles d'un document.
// "key" correspond à la valeur du champ "status" dans Data.js.
export const STATUSES = [
  { key: "validated", name: "Validés" },
  { key: "pending", name: "En attente" },
  { key: "published", name: "Publiés" },
  { key: "draft", name: "Brouillons" },
  { key: "archived", name: "Archivés" },
  { key: "expired", name: "Expirés" },
  { key: "confidential", name: "Confidentiels" },
  { key: "review", name: "En révision" },
];