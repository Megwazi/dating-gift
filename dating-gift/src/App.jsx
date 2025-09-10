import { Routes, Route } from "react-router-dom";
import LandingPage from "./LandingPage";
import Temas from "./Temas";
import Create from "./Create";
import PixelTheme from "./assets/themes/PixelTheme";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/temas" element={<Temas />} />
      <Route path="/create" element={<Create />} />
      <Route path="/pixel" element={<PixelTheme />} />
    </Routes>
  );
}

export default App;
