import { useTheme } from "../context/ThemeContext";

const recommendations = [
  {
    id: 1,
    country: "Италия",
    city: "Рим",
    reason: "Вечный город с невероятной историей, вкуснейшей пастой и колизеем",
    image: "https://avatars.mds.yandex.net/i?id=3c35a6b1430ac5076ffff874057d5e41_l-8991021-images-thumbs&n=13",
  },
  {
    id: 2,
    country: "Франция",
    city: "Париж",
    reason: "Романтика, Эйфелева башня, круассаны и лучшие музеи мира",
    image: "https://avatars.mds.yandex.net/i?id=e21c6bdcf7fdd85fc26e729646379a0a_l-12805659-images-thumbs&n=13",
  },
  {
    id: 3,
    country: "Япония",
    city: "Токио",
    reason: "Футуристичные технологии, древние храмы и самая вкусная рамен",
    image: "https://avatars.mds.yandex.net/i?id=8cc7fe40abf7cbbbab3f13cfcb0cce19_l-10100796-images-thumbs&n=13",
  },
  {
    id: 4,
    country: "Турция",
    city: "Стамбул",
    reason: "Город на двух континентах, восточные базары и уникальная архитектура",
    image: "https://s.yimg.com/ny/api/res/1.2/UDjTKqE_2vI1gXdlXMoLtQ--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyNDI7aD03Nzc7Y2Y9d2VicA--/https://media.zenfs.com/en/the_telegraph_258/5414709ce03b77ff9268fe078ff35db0",
  },
];

export const HomePage = () => {
  const { theme } = useTheme();
   const cardStyle = {
        border: `1px solid ${theme === "dark" ? "#444" : "#e0e0e0"}`,
        borderRadius: "16px",
        overflow: "hidden",
        backgroundColor: theme === "dark" ? "#2d2d3a" : "white",
        transition: "transform 0.2s",
        cursor: "pointer",
        color: theme === "dark" ? "#e0e0e0" : "#333",
    };

    const containerStyle = {
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "30px",
        minHeight: "100vh",
        backgroundColor: theme === "dark" ? "#1a1a2e" : "#f0f2f5",
        color: theme === "dark" ? "#e0e0e0" : "#333",
    };

    const headerStyle = {
        fontSize: "56px",
        fontWeight: "bold",
        marginBottom: "15px",
        color: theme === "dark" ? "#fff" : "#1a1a2e",
    };

    const subtitleStyle = {
        fontSize: "22px",
        color: theme === "dark" ? "#ccc" : "#555",
        marginBottom: "10px",
    };

    const smallTextStyle = {
        fontSize: "14px",
        color: theme === "dark" ? "#aaa" : "#888",
    };

    const tipStyle = {
        marginTop: "25px",
        padding: "15px",
        backgroundColor: theme === "dark" ? "#3a3a4a" : "#e8f4f8",
        borderRadius: "12px",
        fontSize: "16px",
        color: theme === "dark" ? "#8bb9fe" : "#2c6e9e",
    };

    return (
        <div style={containerStyle}>
            <div style={{ textAlign: "center", marginBottom: "50px" }}>
                <h1 style={headerStyle}>✈️ TripPlanner</h1>
                <p style={subtitleStyle}>Ваш личный помощник в организации путешествий</p>
                <p style={smallTextStyle}>Создавайте маршруты, планируйте дни, ничего не забывайте</p>
                <div style={tipStyle}>💡 Просто добавьте поездку — и она сохранится в вашем браузере</div>
            </div>

            <div style={{ marginBottom: "60px" }}>
                <h2 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "15px", borderBottom: `3px solid ${theme === "dark" ? "#6ea8fe" : "#007bff"}`, paddingBottom: "10px", display: "inline-block" }}>
                    🌍 Популярные направления
                </h2>
                <p style={{ fontSize: "16px", color: theme === "dark" ? "#aaa" : "#666", marginBottom: "30px" }}>
                    Вдохновляйтесь идеями для вашего следующего путешествия
                </p>
                <div style={{ display: "grid", gap: "30px", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
                    {recommendations.map((rec) => (
                        <div key={rec.id} style={cardStyle}>
                            <img src={rec.image} alt={rec.city} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
                            <div style={{ padding: "16px" }}>
                                <h3 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "8px", color: theme === "dark" ? "#fff" : "#333" }}>
                                    {rec.city}, {rec.country}
                                </h3>
                                <p style={{ fontSize: "14px", color: theme === "dark" ? "#aaa" : "#666", marginBottom: "10px", lineHeight: "1.5" }}>
                                    {rec.reason}
                                </p>
                                <span style={{ fontSize: "13px", color: theme === "dark" ? "#8bb9fe" : "#007bff" }}>✨ Рекомендуем</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};