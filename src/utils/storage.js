/**
 * storage.js
 * Lecture et écriture de la configuration dans le localStorage du navigateur.
 *
 * Format enregistré :
 * {
 *   layout: [{ i, x, y, w, h, ... }],   // position et taille de chaque module
 *   colors: { "CAT-001": "#dbeafe" }    // couleur de fond par module
 * }
 */

import { STORAGE_KEY } from "./constants";

/**
 * Charge la configuration enregistrée.
 *
 * @returns {object|null} La configuration, ou null si aucune n'existe
 *                        (ou si elle est illisible).
 */
export function loadConfig() {
  try {
    const rawConfig = localStorage.getItem(STORAGE_KEY);
    return rawConfig ? JSON.parse(rawConfig) : null;
  } catch (error) {
    return null;
  }
}

/**
 * Enregistre la configuration.
 *
 * @param {object} config - { layout, colors }
 * @returns {boolean} true si l'enregistrement a réussi, sinon false.
 */
export function saveConfig(config) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    return true;
  } catch (error) {
    return false;
  }
}