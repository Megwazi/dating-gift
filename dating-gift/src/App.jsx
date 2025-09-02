import { Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import Temas from "./Temas";

function App() {
  return (
    <Routes>
      <Route path="/inicio" element={<LandingPage />} />
      <Route path="/temas" element={<Temas />} />
    </Routes>
  );
}

export default App;
