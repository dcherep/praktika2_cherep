import { useTheme } from "../context/ThemeContext";

const tips = [
    { id: 1, agent: "Анна", text: "Покупайте билеты за 2–3 месяца до вылета — так дешевле на 30–50%." },
    { id: 2, agent: "Максим", text: "В Таиланде лучший сезон — с ноября по февраль." },
    { id: 3, agent: "Елена", text: "В Европе всегда носите с собой разменные монеты." },
    { id: 4, agent: "Ольга", text: "Проверяйте отзывы на нескольких сайтах." },
    { id: 5, agent: "Иван", text: "Бронируйте отели с бесплатной отменой." },
];

export const TipsPage = () => {
    const { theme } = useTheme();

    const cardStyle = {
        backgroundColor: theme === "dark" ? "rgba(30,30,50,0.9)" : "rgba(255,255,255,0.9)",
        borderRadius: "16px",
        padding: "20px",
        marginBottom: "16px",
        border: `1px solid ${theme === "dark" ? "#444" : "#ddd"}`,
    };

    return (
        <div>
            <h1 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "12px", color: theme === "dark" ? "#fff" : "#1a1a2e" }}>
                💡 Советы агентов по турам
            </h1>
            <p style={{ color: theme === "dark" ? "#aaa" : "#555", marginBottom: "24px", fontSize: "16px" }}>
                Профессиональные рекомендации для ваших путешествий
            </p>
            {tips.map((tip) => (
                <div key={tip.id} style={cardStyle}>
                    <div style={{ fontWeight: "bold", color: "#007bff", marginBottom: "6px" }}>
                        🧳 {tip.agent}
                    </div>
                    <p style={{ fontSize: "15px", color: theme === "dark" ? "#ddd" : "#333" }}>
                        “{tip.text}”
                    </p>
                </div>
            ))}
        </div>
    );
};