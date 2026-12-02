/**
 * ConfigPanel.jsx
 * Fenêtre flottante (pop-up) de configuration : choix de la couleur de chaque
 * module et boutons d'enregistrement.
 * La fenêtre se déplace en faisant glisser son en-tête.
 * Le déplacement et le redimensionnement des modules se font directement sur
 * la grille tant que cette fenêtre est ouverte.
 */

import { useEffect, useRef, useState } from "react";

import { COLORS, DEFAULT_COLOR } from "../utils/constants.js";
import "./ConfigPanel.css";

const PANEL_WIDTH = 340; // largeur par défaut (doit correspondre au CSS)
const HEADER_HEIGHT = 60; // partie de l'en-tête qui doit toujours rester visible

/**
 * Empêche la fenêtre de sortir de l'écran (l'en-tête reste toujours atteignable).
 */
function clampPosition(x, y, width) {
  return {
    x: Math.min(Math.max(0, x), Math.max(0, window.innerWidth - width)),
    y: Math.min(Math.max(0, y), Math.max(0, window.innerHeight - HEADER_HEIGHT)),
  };
}

/**
 * @param {boolean}  props.open          - La fenêtre est-elle ouverte ?
 * @param {object[]} props.categories    - Liste des modules
 * @param {object}   props.colors        - Couleurs choisies { idModule: "#hex" }
 * @param {boolean}  props.hasChanges    - Y a-t-il des modifications non enregistrées ?
 * @param {string}   props.message       - Message de retour (succès ou erreur)
 * @param {function} props.onColorChange - Appelée avec (idModule, couleur)
 * @param {function} props.onSave        - Enregistre la configuration
 * @param {function} props.onCancel      - Annule les modifications
 * @param {function} props.onReset       - Remet la configuration par défaut
 * @param {function} props.onClose       - Ferme la fenêtre
 */
function ConfigPanel({
  open,
  categories,
  colors,
  hasChanges,
  message,
  onColorChange,
  onSave,
  onCancel,
  onReset,
  onClose,
}) {
  const panelRef = useRef(null);

  // Décalage entre le curseur et le coin de la fenêtre pendant un déplacement
  // (null quand on ne déplace rien)
  const dragRef = useRef(null);

  const [dragging, setDragging] = useState(false);

  // Position de la fenêtre : en haut à droite au départ.
  // Elle est conservée quand on ferme puis rouvre la fenêtre.
  const [position, setPosition] = useState(() =>
    clampPosition(window.innerWidth - PANEL_WIDTH - 30, 70, PANEL_WIDTH)
  );

  // Si l'écran est redimensionné, on ramène la fenêtre dans l'écran
  useEffect(() => {
    function handleResize() {
      const width = panelRef.current?.offsetWidth ?? PANEL_WIDTH;
      setPosition((current) => clampPosition(current.x, current.y, width));
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /** Début du déplacement : appui sur l'en-tête (hors boutons). */
  function handlePointerDown(event) {
    if (event.target.closest("button")) return;

    const rect = panelRef.current.getBoundingClientRect();
    dragRef.current = {
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  /** Pendant le déplacement : la fenêtre suit le curseur. */
  function handlePointerMove(event) {
    if (!dragRef.current) return;

    const { offsetX, offsetY } = dragRef.current;
    const width = panelRef.current?.offsetWidth ?? PANEL_WIDTH;

    setPosition(
      clampPosition(event.clientX - offsetX, event.clientY - offsetY, width)
    );
  }

  /** Fin du déplacement. */
  function handlePointerUp() {
    dragRef.current = null;
    setDragging(false);
  }

  // Fenêtre fermée : rien à afficher
  // (les hooks ci-dessus restent appelés : la position est donc conservée)
  if (!open) return null;

  return (
    <aside
      ref={panelRef}
      className={dragging ? "config-panel dragging" : "config-panel"}
      style={{ left: position.x, top: position.y }}
      role="dialog"
      aria-label="Configuration"
    >
      {/* En-tête : sert de poignée de déplacement */}
      <div
        className="config-panel-header"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <h2>Configuration</h2>
        <button type="button" onClick={onClose} aria-label="Fermer la fenêtre">
          ✕
        </button>
      </div>

      {/* Corps : aide et choix des couleurs */}
      <div className="config-panel-body">
        <p className="config-hint">
          Déplacez cette fenêtre par son titre. Déplacez un module par son titre
          et redimensionnez-le avec le coin en bas à droite.
        </p>

        <h3>Couleur des modules</h3>

        {categories.map((category) => {
          // Couleur actuelle du module (blanc par défaut)
          const currentColor = colors[category.id] || DEFAULT_COLOR;

          return (
            <div className="config-module" key={category.id}>
              <span>{category.name}</span>

              <div className="color-list">
                {COLORS.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    className={
                      color.value === currentColor
                        ? "color-swatch selected"
                        : "color-swatch"
                    }
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                    aria-label={color.name}
                    onClick={() => onColorChange(category.id, color.value)}
                  />
                ))}
              </div>
            </div>
          );
        })}

        <button type="button" className="reset-button" onClick={onReset}>
          Rétablir les valeurs par défaut
        </button>
      </div>

      {/* Pied : état et boutons d'action */}
      <div className="config-panel-footer">
        <p className="config-message">
          {message || (hasChanges ? "Modifications non enregistrées" : "")}
        </p>

        <div className="config-actions">
          <button type="button" onClick={onCancel} disabled={!hasChanges}>
            Annuler
          </button>
          <button
            type="button"
            className="save-button"
            onClick={onSave}
            disabled={!hasChanges}
          >
            Enregistrer
          </button>
        </div>
      </div>
    </aside>
  );
}

export default ConfigPanel;