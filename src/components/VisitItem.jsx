function VisitItem({ visit, onDeleteItem }) {
  const statusClass = visit.status.toLowerCase();

  return (
    <li className={`visit-item visit-item--${statusClass}`}>
      <div className="visit-item__rail"></div>
      <div className="visit-item__body">
        <div className="visit-item__top">
          <span className="visit-item__name">{visit.branch}</span>
          <span
            className={`visit-item__badge visit-item__badge--${statusClass}`}
          >
            {visit.status}
          </span>
        </div>
        <p className="visit-item__note">{visit.note}</p>
        <span className="visit-item__date">{visit.date}</span>
      </div>
      <button
        className="visit-item__remove"
        aria-label="Remove visit"
        onClick={() => onDeleteItem(visit.id)}
      >
        ✕
      </button>
    </li>
  );
}

export default VisitItem;
