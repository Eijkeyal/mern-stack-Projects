import { useState } from "react";

/**
 * One professional, one card. It receives the data to show as a prop and owns a
 * single piece of local state: whether its description is expanded.
 *
 * That local state is why `key` matters in App — expanded/collapsed belongs to a
 * PERSON, not to a position in the list.
 */
function ProfessionalCard({ professional, onEdit, onDelete }) {
  // Local state, one copy per card. Each card expands and collapses on its own,
  // and nothing outside this component needs to know about it.
  const [expanded, setExpanded] = useState(false);

  function handleContact() {
    console.log(`Contacting ${professional.name}`);
  }

  return (
    <div className="professional-card">
      {/* Everything shown here comes from props — the card reads the data, it
          never changes it. Props flow one way: parent → child. */}
      <h2 className="professional-name">{professional.name}</h2>
      <h3 className="professional-title">{professional.title}</h3>

      <p className="professional-email">{professional.email}</p>

      <button
        type="button"
        className="link-button"
        // Pass the FUNCTION, don't call it. onClick={setExpanded(!expanded)}
        // would run during render and loop forever; the arrow wrapper delays it
        // until the click actually happens.
        onClick={() => setExpanded(!expanded)}
      >
        {/* The label describes what the click will do next, so it flips too. */}
        {expanded ? "Hide info" : "Show info"}
      </button>

      {/* Conditional rendering: `null` means render nothing at all. */}
      {expanded ? (
        <p className="professional-description">{professional.description}</p>
      ) : null}

      <div className="card-actions">
        <button type="button" className="btn" onClick={handleContact}>
          Contact
        </button>
        <button
          type="button"
          className="btn"
          // The arrow wrapper is also how we pass an argument. The card doesn't
          // edit anything itself — it tells App which professional was clicked
          // and App decides what that means. Events flow up, data flows down.
          onClick={() => onEdit(professional)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger"
          // Delete only needs the id to identify the row — App does the removing
          // (and asks for confirmation first).
          onClick={() => onDelete(professional._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProfessionalCard;
