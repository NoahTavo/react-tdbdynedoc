/**
 * ModuleCard.jsx
 * Carte d'une catégorie : titre, nombre de documents et une vue des statuts
 * (liste, histogramme ou camembert) que l'on peut changer avec les flèches.
 */

import { useState } from "react";

import StatusList from "./StatusList.jsx";
import StatusBarChart from "./StatusBarChart.jsx";
import StatusPieChart from "./StatusPieChart.jsx";
import { getDocuments } from "../utils/helpers.js";
import "./ModuleCard.css";

// Vues disponibles, dans l'ordre d'affichage
const views = [StatusList, StatusBarChart, StatusPieChart];

/**
 * @param {object}  props.category - La catégorie à afficher
 * @param {string}  props.color    - Couleur de fond de la carte
 * @param {boolean} props.editing  - true quand le panneau de configuration est ouvert
 */
function ModuleCard({ category, color, editing }) {
  // Index de la vue actuellement affichée
  const [viewIndex, setViewIndex] = useState(0);

  const totalDocuments = getDocuments(category).length;
  const CurrentView = views[viewIndex];

  /** Passe à la vue précédente (retour à la fin si on est sur la première). */
  function showPreviousView() {
    setViewIndex((viewIndex + views.length - 1) % views.length);
  }

  /** Passe à la vue suivante (retour au début si on est sur la dernière). */
  function showNextView() {
    setViewIndex((viewIndex + 1) % views.length);
  }

  return (
    <div
      className={editing ? "category-card editing" : "category-card"}
      style={{ backgroundColor: color }}
    >
      {/* En-tête : titre et flèches (sert aussi de poignée de déplacement) */}
      <div className="category-header">
        <h2 title={category.name}>{category.name}</h2>

        <div className="category-navigation">
          <button
            type="button"
            onClick={showPreviousView}
            aria-label="Vue précédente"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={showNextView}
            aria-label="Vue suivante"
          >
            ›
          </button>
        </div>
      </div>

      {/* Nombre total de documents */}
      <div className="category-total">
        <strong>{totalDocuments}</strong>
        <span>Documents</span>
      </div>

      {/* Contenu : occupe tout l'espace restant de la carte */}
      <div className="category-content">
        <div className="category-content-inner">
          <CurrentView category={category} />
        </div>
      </div>
    </div>
  );
}

export default ModuleCard;