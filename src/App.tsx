import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { TripsPage } from "./pages/TripsPage";
import { AboutPage } from "./pages/AboutPage";

function App() {
  return (
    <BrowserRouter>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "30px" }}>
        
        {/* ===== МЕНЮ (крупное) ===== */}
        <nav style={{ 
          display: "flex", 
          gap: "30px", 
          marginBottom: "40px", 
          borderBottom: "2px solid #ddd", 
          paddingBottom: "15px" 
        }}>
          <Link to="/" style={{ textDecoration: "none", color: "#007bff", fontSize: "18px", fontWeight: "600" }}>
            🏠 Главная
          </Link>
          <Link to="/trips" style={{ textDecoration: "none", color: "#007bff", fontSize: "18px", fontWeight: "600" }}>
            🗺️ Мои поездки
          </Link>
          <Link to="/about" style={{ textDecoration: "none", color: "#007bff", fontSize: "18px", fontWeight: "600" }}>
            ℹ️ О проекте
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/trips" element={<TripsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;