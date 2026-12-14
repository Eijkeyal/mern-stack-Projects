import { useState } from "react";

function ProfessionalCard({ professional }) {
  const handleContact = () => {
    alert(`Contacting ${professional.name}`);
  };

  const [count, setCount] = useState(0);
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="professional-card">
      <h1>{count}</h1>

      <h2>{professional.name}</h2>
      <h3>{professional.title}</h3>

      {showInfo && (
        <p>{professional.description}</p>
      )}

      <div className="professional-card-buttons">
        <button onClick={handleContact}>Greet</button>

        <button onClick={() => setCount(count + 5)}>
          Increase Count
        </button>

        <button onClick={() => setShowInfo(!showInfo)}>
          {showInfo ? "Hide Info" : "Show Info"}
        </button>
      </div>
    </div>
  );
}

export default ProfessionalCard;