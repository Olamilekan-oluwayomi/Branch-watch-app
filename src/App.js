import Stats from "./components/Stats";
import FilterBar from "./components/FilterBar";
import VisitForm from "./components/VisitForm";
import VisitList from "./components/VisitList";
import "./App.css";
import { useState, useEffect } from "react";

// const sampleVisits = [
//   {
//     id: 1,
//     branch: "North Branch",
//     date: "12 Jun",
//     status: "Visited",
//     note: "All clear, staffing full.",
//   },
//   {
//     id: 2,
//     branch: "East Branch",
//     date: "—",
//     status: "Pending",
//     note: "Awaiting scheduling this week.",
//   },
//   {
//     id: 3,
//     branch: "Central Branch",
//     date: "10 Jun",
//     status: "Issue",
//     note: "Vacant role, no replacement yet.",
//   },
//   {
//     id: 4,
//     branch: "West Annex",
//     date: "15 Jun",
//     status: "Visited",
//     note: "Covering for Central this month.",
//   },
// ];

function App() {
  const [filterBy, setFilterBy] = useState("All");
  const [log, setLog] = useState(function () {
    const stored = localStorage.getItem("branchWatchLog");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("branchWatchLog", JSON.stringify(log));
  }, [log]);

  let filterBranch = log;

  if (filterBy === "Visited") {
    filterBranch = log.filter((branch) => branch.status === "Visited");
  }
  if (filterBy === "Pending") {
    filterBranch = log.filter((branch) => branch.status === "Pending");
  }
  if (filterBy === "Issue") {
    filterBranch = log.filter((branch) => branch.status === "Issue");
  }

  function handleAddNewVisit(visit) {
    setLog((log) => [...log, visit]);
  }

  function handleDeleteItem(id) {
    setLog((log) => log.filter((log) => log.id !== id));
  }

  function handleClearAll() {
    if (window.confirm("Delete all visits? This cannot be undone.")) {
      setLog([]);
    }
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Branch Watch</h1>
        <p className="app__subtitle">Field supervision log</p>
      </header>

      <Stats visits={filterBranch} />
      <FilterBar filterBy={filterBy} onFilterBy={setFilterBy} />
      <VisitForm onAddNewVisit={handleAddNewVisit} />
      <button className="app__clear-all" onClick={handleClearAll}>
        Clear all
      </button>
      <VisitList visits={filterBranch} onDeleteItem={handleDeleteItem} />
    </div>
  );
}

export default App;
