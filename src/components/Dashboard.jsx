/**
 * Dashboard.jsx
 * Page principale : affiche la grille de modules et gère la configuration
 * (position, taille et couleur de chaque module).
 */

import { useState } from "react";
import ReactGridLayout, { useContainerWidth } from "react-grid-layout";

import gedData from "../data/Data.js";
import ModuleCard from "./ModuleCard.jsx";
import ConfigPanel from "./ConfigPanel.jsx";
import { DEFAULT_COLOR } from "../utils/constants.js";
import { loadConfig, saveConfig } from "../utils/storage.js";

// Styles de la bibliothèque de grille (obligatoires)
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import "./Dashboard.css";

const categories = gedData.categories;

/**
 * * Construit la disposition par défaut : 2 modules par ligne.
 * * La grille compte 12 colonnes, un module en occupe donc 6.
 */
function createDefaultLayout() {
  return categories.map((category, index) => ({
    i: category.id, // identifiant du module (doit correspondre à la "key")
    x: (index % 2) * 6, // colonne : 0 (gauche) ou 6 (droite)
    y: Math.floor(index / 2) * 7, // ligne
    w: 6, // largeur (en colonnes)
    h: 7, // hauteur (en lignes)
    minW: 3, // largeur minimale
    minH: 5, // hauteur minimale
  }));
}

/**
 * Retourne la disposition d'une configuration enregistrée.
 * Si elle est absente ou ne correspond plus aux données, on utilise
 * la disposition par défaut.
 */
function getLayout(config) {
  if (config?.layout?.length === categories.length) {
    return config.layout;
  }
  return createDefaultLayout();
}

function Dashboard() {
  // Mesure la largeur du conteneur, nécessaire à la grille
  const { width, containerRef, mounted } = useContainerWidth();

  // Configuration enregistrée (chargée une seule fois au démarrage)
  const [savedConfig, setSavedConfig] = useState(loadConfig);

  // Configuration en cours de modification (brouillon)
  const [layout, setLayout] = useState(() => getLayout(savedConfig));
  const [colors, setColors] = useState(savedConfig?.colors ?? {});

  // État de l'interface
  const [panelOpen, setPanelOpen] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [message, setMessage] = useState("");

  /** Appelée à la fin d'un déplacement ou d'un redimensionnement. */
  function handleLayoutChange(newLayout) {
    setLayout([...newLayout]);
    setHasChanges(true);
    setMessage("N'oubliez pas d'enregistrer vos modifications !");
  }

  /** Change la couleur de fond d'un module. */
  function handleColorChange(categoryId, color) {
    setColors({ ...colors, [categoryId]: color });
    setHasChanges(true);
    setMessage("N'oubliez pas d'enregistrer vos modifications !");
  }

  /** Enregistre la configuration dans le navigateur. */
  function handleSave() {
    const config = { layout, colors };

    if (saveConfig(config)) {
      setSavedConfig(config);
      setHasChanges(false);
      setMessage("Configuration enregistrée");
    } else {
      setMessage("Erreur : enregistrement impossible");
    }
  }

  /** Annule les modifications et revient à la dernière configuration enregistrée. */
  function handleCancel() {
    setLayout(getLayout(savedConfig));
    setColors(savedConfig?.colors ?? {});
    setHasChanges(false);
    setMessage("Vous avez pas enregistré vos modifications");
  }

  /** Remet la disposition et les couleurs par défaut (à enregistrer ensuite). */
  function handleReset() {
    setLayout(createDefaultLayout());
    setColors({});
    setHasChanges(true);
    setMessage("Vous venez de réinitialiser la configuration : n'oubliez pas d'enregistrer !");
  }

  return (
    <div className={panelOpen ? "dashboard panel-open" : "dashboard"}>
      {/* En-tête : titre */}
      <header className="dashboard-header">
        <h1>Futur tableau de bord de dynedoc</h1>
      </header>

      {/* Bouton de configuration : fixé à l'écran, il suit le défilement */}
      <button
        type="button"
        className="config-button"
        onClick={() => setPanelOpen(!panelOpen)}
      >
        Configurer{hasChanges && " •"}
      </button>

      {/* Grille de modules (déplaçables seulement quand le panneau est ouvert) */}
      <div
        ref={containerRef}
        className={panelOpen ? "dashboard-grid editing" : "dashboard-grid"}
      >
        {mounted && (
          <ReactGridLayout
            width={width}
            layout={layout}
            gridConfig={{ cols: 12, rowHeight: 40, margin: [15, 15] }}
            dragConfig={{
              enabled: panelOpen,
              handle: ".category-header", // on déplace via l'en-tête
              cancel: "button", // les boutons ne déclenchent pas de déplacement
            }}
            resizeConfig={{ enabled: panelOpen, handles: ["se"] }}
            onDragStop={handleLayoutChange}
            onResizeStop={handleLayoutChange}
          >
            {categories.map((category) => (
              <div key={category.id}>
                <ModuleCard
                  category={category}
                  color={colors[category.id] || DEFAULT_COLOR}
                  editing={panelOpen}
                />
              </div>
            ))}
          </ReactGridLayout>
        )}
      </div>

      {/* Panneau de configuration */}
      <ConfigPanel
        open={panelOpen}
        categories={categories}
        colors={colors}
        hasChanges={hasChanges}
        message={message}
        onColorChange={handleColorChange}
        onSave={handleSave}
        onCancel={handleCancel}
        onReset={handleReset}
        onClose={() => setPanelOpen(false)}
      />
    </div>
  );
}

export default Dashboard;