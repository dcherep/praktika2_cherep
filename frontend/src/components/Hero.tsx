import { useTheme } from "../context/ThemeContext";

export const Hero = () => {
    const { theme } = useTheme();

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "60px 20px",
                borderRadius: "24px",
                marginBottom: "40px",
                background:
                    theme === "dark"
                        ? "linear-gradient(145deg, #1a1a2e, #2d2d3a)"
                        : "linear-gradient(145deg, #e3f2fd, #ffffff)",
                boxShadow: theme === "dark" ? "0 8px 32px rgba(0,0,0,0.4)" : "0 8px 32px rgba(0,0,0,0.08)",
                border: `1px solid ${theme === "dark" ? "#444" : "#e0e0e0"}`,
            }}
        >
            <h1 style={{ fontSize: "52px", fontWeight: "bold", marginBottom: "16px", color: theme === "dark" ? "#fff" : "#1a1a2e" }}>
                ✈️ Планируй путешествия с умом
            </h1>
            <p style={{ fontSize: "20px", color: theme === "dark" ? "#ccc" : "#555", maxWidth: "600px", marginBottom: "24px" }}>
                Создай маршрут, добавь чек-лист, следи за бюджетом — всё в одном месте.
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
                <a href="/trips" style={{ backgroundColor: "#007bff", color: "white", padding: "12px 28px", borderRadius: "40px", textDecoration: "none", fontWeight: "bold", fontSize: "16px" }}>
                    🚀 Начать планировать
                </a>
                <a href="/map" style={{ backgroundColor: "transparent", color: "#007bff", padding: "12px 28px", borderRadius: "40px", textDecoration: "none", fontWeight: "bold", fontSize: "16px", border: `2px solid #007bff` }}>
                    🗺️ Посмотреть карту
                </a>
            </div>
        </div>
    );
};