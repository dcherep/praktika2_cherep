import { useTheme } from "../context/ThemeContext";

const agents = [
    {
        id: 1,
        name: "Анна Иванова",
        city: "Москва",
        phone: "+7 (495) 123-45-67",
        email: "anna@travel.ru",
        description: "Специалист по Европе. Организует туры в Италию, Францию, Испанию.",
        rating: 4.8,
        photo: "https://cdn.fishki.net/upload/post/201602/25/1861638/4_21.jpg",
    },
    {
        id: 2,
        name: "Максим Соколов",
        city: "Санкт-Петербург",
        phone: "+7 (812) 987-65-43",
        email: "maxim@travel.ru",
        description: "Эксперт по Азии. Таиланд, Вьетнам, Япония — его стихия.",
        rating: 4.9,
        photo: "https://s.yimg.com/ny/api/res/1.2/ymnyfxAj46PhVE6ga73Wdw--/YXBwaWQ9aGlnaGxhbmRlcjt3PTk2MDtoPTEzNjc7Y2Y9d2VicA--/https://media.zenfs.com/en/entertainment_weekly_785/cfd6bfa178cf62ce34e3dd380a2590f9",
    },
    {
        id: 3,
        name: "Елена Петрова",
        city: "Новосибирск",
        phone: "+7 (383) 555-44-33",
        email: "elena@travel.ru",
        description: "Организует туры по России и странам СНГ. Индивидуальный подход.",
        rating: 4.7,
        photo: "https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/d67cd4c6-979a-42eb-8d6a-a090843df526/1920x",
    },
    {
        id: 4,
        name: "Ольга Смирнова",
        city: "Казань",
        phone: "+7 (843) 222-33-44",
        email: "olga@travel.ru",
        description: "Специалист по отелям и курортам. Подберёт лучший вариант для вас.",
        rating: 4.8,
        photo: "https://cdn.7days.ru/pic/68f/5E799AC6853D405F43258CE40051AE55/1772973/88.jpg",
    },
];

export const AgentsPage = () => {
    const { theme } = useTheme();

    const cardStyle = {
        backgroundColor: theme === "dark" ? "rgba(30,30,50,0.9)" : "rgba(255,255,255,0.95)",
        borderRadius: "16px",
        padding: "24px",
        marginBottom: "20px",
        border: `1px solid ${theme === "dark" ? "#444" : "#ddd"}`,
        boxShadow: theme === "dark" ? "0 4px 12px rgba(0,0,0,0.3)" : "0 4px 12px rgba(0,0,0,0.05)",
        backdropFilter: "blur(4px)",
    };

    const containerStyle = {
        maxWidth: "900px",
        margin: "0 auto",
        padding: "30px",
    };

    return (
        <div style={containerStyle}>
            <h1 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "12px", color: theme === "dark" ? "#fff" : "#1a1a2e" }}>
                🧳 Наши тур-агенты
            </h1>
            <p style={{ color: theme === "dark" ? "#aaa" : "#555", marginBottom: "24px", fontSize: "16px" }}>
                Профессионалы, которые помогут вам организовать идеальное путешествие
            </p>
           {agents.map((agent) => (
                <div key={agent.id} style={cardStyle}>
                    <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
                        <img
                            src={agent.photo}
                            alt={agent.name}
                            style={{
                                width: "120px",
                                height: "120px",
                                borderRadius: "50%",
                                objectFit: "cover",
                                border: `2px solid ${theme === "dark" ? "#6ea8fe" : "#007bff"}`,
                            }}
                        />
                        <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
                                <div>
                                    <h2 style={{ fontSize: "22px", fontWeight: "bold", color: theme === "dark" ? "#fff" : "#1a1a2e" }}>
                                        {agent.name}
                                    </h2>
                                    <p style={{ color: theme === "dark" ? "#ccc" : "#555" }}>📍 {agent.city}</p>
                                </div>
                                <div style={{ fontSize: "18px", color: "#f5b342" }}>
                                    ⭐ {agent.rating}
                                </div>
                            </div>
                            <p style={{ marginTop: "12px", color: theme === "dark" ? "#ddd" : "#333" }}>
                                {agent.description}
                            </p>
                            <div style={{ marginTop: "12px", fontSize: "14px", color: theme === "dark" ? "#aaa" : "#666" }}>
                                📞 {agent.phone} &nbsp;|&nbsp; ✉️ {agent.email}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};