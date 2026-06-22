import VisitItem from "./VisitItem";

function VisitList({ visits, onDeleteItem }) {
  return (
    <ul className="visit-list">
      {visits.map((visit) => (
        <VisitItem key={visit.id} visit={visit} onDeleteItem={onDeleteItem} />
      ))}
    </ul>
  );
}

export default VisitList;
