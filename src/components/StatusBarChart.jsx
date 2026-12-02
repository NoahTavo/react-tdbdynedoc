/**
 * StatusBarChart.jsx
 * Affiche le nombre de documents par statut sous forme d'histogramme (ECharts).
 */

import { useEffect, useRef } from "react";
import * as echarts from "echarts";

import { getStatusCounts } from "../utils/helpers.js";

/**
 * @param {object} props.category - La catégorie à analyser
 */
function StatusBarChart({ category }) {
  // Référence vers la <div> dans laquelle ECharts dessine le graphique
  const chartRef = useRef(null);

  useEffect(() => {
    // Création du graphique
    const chart = echarts.init(chartRef.current);
    const statusCounts = getStatusCounts(category);

    // Configuration du graphique
    chart.setOption({
      tooltip: { trigger: "axis" },
      grid: { left: "3%", right: "4%", top: 16, bottom: 4, containLabel: true },
      xAxis: {
        type: "category",
        data: statusCounts.map((status) => status.name),
        axisLabel: { interval: 0, rotate: 25 },
      },
      yAxis: { type: "value", minInterval: 1 }, // graduations entières uniquement
      series: [
        {
          name: "Documents",
          type: "bar",
          data: statusCounts.map((status) => status.count),
          itemStyle: { color: "#2563eb" },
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

export default StatusBarChart;