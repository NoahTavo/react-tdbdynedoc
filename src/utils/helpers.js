/**
 * helpers.js
 * Fonctions utilitaires pour lire les données d'une catégorie.
 */

import { STATUSES } from "./constants";

/**
 * Retourne la liste de tous les documents d'une catégorie,
 * tous dossiers confondus.
 *
 * @param {object} category - Une catégorie de Data.js
 * @returns {object[]} Tableau de documents
 */
export function getDocuments(category) {
  return category.folders.flatMap((folder) => folder.documents);
}

/**
 * Compte les documents d'une catégorie pour chaque statut.
 * Les statuts sans document sont exclus du résultat.
 *
 * @param {object} category - Une catégorie de Data.js
 * @returns {{ key: string, name: string, count: number }[]}
 */
export function getStatusCounts(category) {
  const documents = getDocuments(category);

  return STATUSES.map((status) => ({
    key: status.key,
    name: status.name,
    count: documents.filter((doc) => doc.status === status.key).length,
  })).filter((status) => status.count > 0);
}