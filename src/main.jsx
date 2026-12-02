/**
 * main.jsx
 * Point d'entrée : monte l'application React dans la page HTML.
 */

import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";
import "./index.css";

// Récupère la <div id="root"> de index.html et y affiche l'application
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);