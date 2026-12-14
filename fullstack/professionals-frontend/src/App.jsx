import { Routes, Route } from "react-router";
import "./App.css";
import ProfessionalsPage from "./pages/ProfessionalsPage";
import NotFoundPage from "./pages/NotFoundPage";
import NavBar from "./components/NavBar";
import LoginPage from "./pages/LoginPage"

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<ProfessionalsPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/login"element={<LoginPage/>}></Route>
         <Route path="/register"element={<LoginPage/>}></Route>
      </Routes>
    </>
  );
}

export default App;
