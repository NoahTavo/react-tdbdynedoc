/**
 * StatusList.jsx
 * Affiche le nombre de documents par statut sous forme de liste.
 */

import { getStatusCounts } from "../utils/helpers.js";

/**
 * @param {object} props.category - La catégorie à analyser
 */
function StatusList({ category }) {
  const statusCounts = getStatusCounts(category);

  return (
    <div>
      {statusCounts.map((status) => (
        <div className="status-row" key={status.key}>
          <span>{status.name}</span>
          <strong>{status.count}</strong>
        </div>
      ))}
    </div>
  );
}

export default StatusList;