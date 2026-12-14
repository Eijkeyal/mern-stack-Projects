import "./App.css";
import ProfessionalCard from "./components/Professionals";

const professional1 = {
  name: "John Doe",
  title: "Software Engineer",
  description:
    "John is a highly skilled software engineer with over 10 years of experience in developing web applications.",
};

const professional2 = {
  name: "Ram",
  title: "Doctor",
  description:
    "Ram is a dedicated doctor with over 15 years of experience in providing quality healthcare.",
};

function App() {
  return (
    <div className="main-page">
      <h1 className="page-title">Search Professionals</h1>

      <div className="professional-cards-container">
        <ProfessionalCard professional={professional1} />
        <ProfessionalCard professional={professional2} />
      </div>
    </div>
  );
}

export default App;