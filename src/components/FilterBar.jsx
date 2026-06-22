function FilterBar({ filterBy, onFilterBy }) {
  return (
    <div className="filter-bar">
      <button
        className={`filter-pill ${filterBy === "All" ? "filter-pill--active" : ""}`}
        onClick={() => onFilterBy("All")}
      >
        All
      </button>
      <button
        className={`filter-pill ${filterBy === "Visited" ? "filter-pill--active" : ""}`}
        onClick={() => onFilterBy("Visited")}
      >
        Visited
      </button>
      <button
        className={`filter-pill ${filterBy === "Pending" ? "filter-pill--active" : ""}`}
        onClick={() => onFilterBy("Pending")}
      >
        Pending
      </button>
      <button
        className={`filter-pill ${filterBy === "Issue" ? "filter-pill--active" : ""}`}
        onClick={() => onFilterBy("Issue")}
      >
        Issue
      </button>
    </div>
  );
}

export default FilterBar;
