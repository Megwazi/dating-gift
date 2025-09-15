import { Routes, Route } from "react-router-dom";
import "quill/dist/quill.core.css";
import LandingPage from "./LandingPage";
import Temas from "./Temas";
import Create from "./assets/themes/Create";
import PixelTheme from "./assets/themes/PixelTheme";
import NotFound from "./NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/temas" element={<Temas />} />
      <Route path="/create" element={<Create />} />
      <Route path="/pixel" element={<PixelTheme />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
