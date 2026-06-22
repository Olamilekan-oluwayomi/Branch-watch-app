import { useState } from "react";

function VisitForm({ onAddNewVisit }) {
  const [branch, setBranch] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("");
  const [note, setNote] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!branch || !date || !status) return;

    const newItem = {
      id: Date.now(),
      branch,
      date,
      status,
      note,
    };

    onAddNewVisit(newItem);

    setBranch("");
    setDate("");
    setStatus("");
    setNote("");
  }

  return (
    <form className="visit-form" onSubmit={handleSubmit}>
      <h2 className="visit-form__title">Log a visit</h2>
      <div className="visit-form__row">
        <input
          type="text"
          placeholder="Branch name"
          className="visit-form__input"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
        />

        <input
          type="date"
          className="visit-form__input"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <select
          className="visit-form__input"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="" disabled>
            Select status
          </option>
          <option value="Visited">Visited</option>
          <option value="Pending">Pending</option>
          <option value="Issue">Issue</option>
        </select>
      </div>

      <textarea
        placeholder="Note (optional)"
        className="visit-form__note"
        rows="2"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button type="submit" className="visit-form__submit">
        + Add visit
      </button>
    </form>
  );
}

export default VisitForm;
