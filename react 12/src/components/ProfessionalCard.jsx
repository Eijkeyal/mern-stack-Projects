import { useState } from "react";

function ProfessionalCard({ professional, onDelete }) {
  const [expanded, setExpanded] = useState(false);

  function handleContact() {
    console.log(`Contacting ${professional.name}`);
  }

  return (
    <div className="professional-card">
      <h2 className="professional-name">{professional.name}</h2>
      <h3 className="professional-title">{professional.title}</h3>

      <p className="professional-email">{professional.email}</p>

      <button
        type="button"
        className="link-button"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Hide info" : "Show info"}
      </button>

      {expanded ? (
        <p className="professional-description">{professional.description}</p>
      ) : null}

      <div className="card-actions">
        <button type="button" className="btn" onClick={handleContact}>
          Contact
        </button>
        <button type="button" className="btn">
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onDelete(professional.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProfessionalCard;
