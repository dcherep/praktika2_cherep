import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { lazy, Suspense } from "react";
import { HomePage } from "./pages/HomePage";
import { TripsPage } from "./pages/TripsPage";
import { AboutPage } from "./pages/AboutPage";
import { AgentsPage } from "./pages/AgentsPage";
import { ToastContainer } from "./components/Toast";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

const MapPage = lazy(() => import("./pages/MapPage"));

const AppContent = () => {
    const { theme, toggleTheme } = useTheme();
    const { ToastContainer: Toasts, showToast } = ToastContainer();

    const styles = {
        container: {
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "30px",
            minHeight: "100vh",
        },
        nav: {
            display: "flex",
            gap: "30px",
            marginBottom: "40px",
            borderBottom: `2px solid ${theme === "dark" ? "#444" : "#ddd"}`,
            paddingBottom: "15px",
            flexWrap: "wrap" as const,
        },
        link: {
            textDecoration: "none",
            color: theme === "dark" ? "#6ea8fe" : "#007bff",
            fontSize: "18px",
            fontWeight: "600",
        },
        themeButton: {
            marginLeft: "auto",
            padding: "8px 16px",
            backgroundColor: theme === "dark" ? "#444" : "#ddd",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "14px",
            color: theme === "dark" ? "#eee" : "#333",
        },
    };

    return (
        <div style={{
            minHeight: "100vh",
            backgroundImage: theme === 'dark'
                ? "url('https://i.pinimg.com/originals/ae/7f/96/ae7f963637c02a6a4b6a288afe81b23c.jpg')"   // тёмное фото
                : "url('https://t4.ftcdn.net/jpg/00/08/76/97/360_F_8769750_jsDOQrR9QfAEWOhGmqVQ4UVVT8BD8yOh.jpg')", // светлое фото
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
        }}>

            <div style={styles.container}>
                <nav style={styles.nav}>
                    <Link to="/" style={styles.link}>🏠 Главная</Link>
                    <Link to="/trips" style={styles.link}>🗺️ Мои поездки</Link>
                    <Link to="/map" style={styles.link}>📍 Карта</Link>
                    <Link to="/agents" style={styles.link}>🧳 Агенты</Link>
                    <Link to="/about" style={styles.link}>ℹ️ О проекте</Link>
                    <button onClick={toggleTheme} style={styles.themeButton}>
                        {theme === 'light' ? '🌙 Тёмная тема' : '☀️ Светлая тема'}
                    </button>
                </nav>

                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/trips" element={<TripsPage showToast={showToast} />} />
                    <Route path="/map" element={
                        <Suspense fallback={<div style={{ textAlign: "center", padding: "50px" }}>Загрузка карты...</div>}>
                            <MapPage />
                        </Suspense>
                    } />
                    <Route path="/agents" element={<AgentsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                </Routes>

                <Toasts />
            </div>
        </div>
    );
};

function App() {
    return (
        <ThemeProvider>
            <BrowserRouter>
                <AppContent />
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;