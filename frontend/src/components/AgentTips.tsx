import { useTheme } from "../context/ThemeContext";

const tips = [
    {
        id: 1,
        agent: "Анна, тур-агент с 10-летним стажем",
        text: "Покупайте билеты за 2–3 месяца до вылета — так дешевле на 30–50%.",
    },
    {
        id: 2,
        agent: "Максим, эксперт по Азии",
        text: "В Таиланде лучший сезон — с ноября по февраль. Избегайте сезона дождей.",
    },
    {
        id: 3,
        agent: "Елена, специалист по Европе",
        text: "В Европе всегда носите с собой разменные монеты — в туалетах и кафе часто нужна мелочь.",
    },
    {
        id: 4,
        agent: "Ольга, агент по отелям",
        text: "Всегда проверяйте отзывы на нескольких сайтах — Booking, Google, Tripadvisor.",
    },
];

export const AgentTips = () => {
    const { theme } = useTheme();

    const cardStyle = {
        backgroundColor: theme === "dark" ? "#2d2d3a" : "white",
        border: `1px solid ${theme === "dark" ? "#444" : "#e0e0e0"}`,
        borderRadius: "16px",
        padding: "20px",
        boxShadow: theme === "dark" ? "0 4px 12px rgba(0,0,0,0.3)" : "0 4px 12px rgba(0,0,0,0.05)",
    };

    return (
        <div style={{ marginTop: "40px" }}>
            <h2 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "12px", color: theme === "dark" ? "#fff" : "#1a1a2e" }}>
                💡 Рекомендации агентов по туру
            </h2>
            <p style={{ color: theme === "dark" ? "#aaa" : "#666", marginBottom: "24px" }}>
                Советы от профессиональных тур-агентов, чтобы ваше путешествие прошло идеально.
            </p>
            <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))" }}>
                {tips.map((tip) => (
                    <div key={tip.id} style={cardStyle}>
                        <div style={{ fontSize: "16px", fontWeight: "bold", color: theme === "dark" ? "#8bb9fe" : "#007bff", marginBottom: "8px" }}>
                            🧳 {tip.agent}
                        </div>
                        <p style={{ fontSize: "14px", color: theme === "dark" ? "#ccc" : "#333", marginBottom: "8px" }}>
                            “{tip.text}”
                        </p>
                        <div style={{ fontSize: "12px", color: theme === "dark" ? "#777" : "#999", marginTop: "4px" }}>
                            ⭐ Рекомендовано агентством
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};