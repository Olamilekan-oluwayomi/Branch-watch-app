function Stats({ visits }) {
  const total = visits.length;
  const visited = visits.filter((v) => v.status === "Visited").length;
  const pending = visits.filter((v) => v.status === "Pending").length;
  const issue = visits.filter((v) => v.status === "Issue").length;

  return (
    <section className="stats">
      <div className="stat-tile">
        <span className="stat-number">{total}</span>
        <span className="stat-label">Total</span>
      </div>
      <div className="stat-tile stat-tile--visited">
        <span className="stat-number">{visited}</span>
        <span className="stat-label">Visited</span>
      </div>
      <div className="stat-tile stat-tile--pending">
        <span className="stat-number">{pending}</span>
        <span className="stat-label">Pending</span>
      </div>
      <div className="stat-tile stat-tile--issue">
        <span className="stat-number">{issue}</span>
        <span className="stat-label">Issue</span>
      </div>
    </section>
  );
}

export default Stats;
