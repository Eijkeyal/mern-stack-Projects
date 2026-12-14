import { useState } from "react";
import "./App.css";
import ProfessionalCard from "./components/ProfessionalCard";
import ProfessionalForm from "./components/ProfessionalForm";

const SEED_PROFESSIONALS = [
  {
    id: "p1",
    name: "John Doe",
    title: "Software Engineer",
    email: "john.doe@example.com",
    description:
      "John is a highly skilled software engineer with over 10 years of experience in developing web applications. He specializes in React and Node.js and has a passion for creating user-friendly interfaces.",
  },
  {
    id: "p2",
    name: "Ram",
    title: "Doctor",
    email: "ram@example.com",
    description:
      "Ram is a dedicated doctor with over 15 years of experience in providing quality healthcare. He specializes in internal medicine and is known for his compassionate approach to patient care.",
  },
  {
    id: "p3",
    name: "Jane Smith",
    title: "Graphic Designer",
    email: "jane.smith@example.com",
    description:
      "Jane is a creative graphic designer with a keen eye for detail. She has worked on numerous branding projects and is skilled in Adobe Creative Suite, including Photoshop and Illustrator.",
  },
];

function App() {
  const [professionals, setProfessionals] = useState(SEED_PROFESSIONALS);
  const [query, setQuery] = useState("");

  function addProfessional(newProfessional) {
    setProfessionals((prev) => [
      ...prev,
      {
        ...newProfessional,
        id: crypto.randomUUID(),
      },
    ]);
  }

  function removeProfessional(id) {
    setProfessionals((prev) =>
      prev.filter((professional) => professional.id !== id)
    );
  }

  const visibleProfessionals = professionals.filter((professional) =>
    professional.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="main-page">
      <h1 className="page-title">Search Professionals</h1>

      <div className="page-body">
        <input
          className="search-input"
          type="search"
          placeholder="Search by name..."
          aria-label="Search professionals by name"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <ProfessionalForm addProf={addProfessional} />
        {visibleProfessionals.length === 0 ? (
          <p className="state-message">Professionals Not Found</p>
        ) : (
          <div className="professional-cards-container">
            {visibleProfessionals.map((professional) => (
              <ProfessionalCard
                key={professional.id}
                professional={professional}
                removeProfessional={() =>
                  removeProfessional(professional.id)
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;