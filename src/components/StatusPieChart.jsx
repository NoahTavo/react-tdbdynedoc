/**
 * StatusPieChart.jsx
 * Affiche la répartition des documents par statut sous forme de camembert (ECharts).
 */

import { useEffect, useRef } from "react";
import * as echarts from "echarts";

import { getStatusCounts } from "../utils/helpers.js";

/**
 * @param {object} props.category - La catégorie à analyser
 */
function StatusPieChart({ category }) {
  // Référence vers la <div> dans laquelle ECharts dessine le graphique
  const chartRef = useRef(null);

  useEffect(() => {
    // Création du graphique
    const chart = echarts.init(chartRef.current);
    const statusCounts = getStatusCounts(category);

    // Configuration du graphique
    chart.setOption({
      // Infobulle : nom, valeur et pourcentage
      tooltip: { trigger: "item", formatter: "{b} : {c} ({d}%)" },
      // Légende en bas, défilante si elle est trop large
      legend: { type: "scroll", bottom: 0, left: "center" },
      series: [
        {
          name: "Statuts des documents",
          type: "pie",
          radius: "55%",
          center: ["50%", "42%"], // remonté pour laisser la place à la légende
          data: statusCounts.map((status) => ({
            name: status.name,
            value: status.count,
          })),
          label: { formatter: "{d}%" }, // pourcentage affiché autour du camembert
        },
      ],
    });

    // Redessine le graphique quand la taille de la carte change
    const observer = new ResizeObserver(() => chart.resize());
    observer.observe(chartRef.current);

    // Nettoyage quand le composant disparaît ou que les données changent
    return () => {
      observer.disconnect();
      chart.dispose();
    };
  }, [category]);

  return <div ref={chartRef} className="chart" />;
}

export default StatusPieChart;