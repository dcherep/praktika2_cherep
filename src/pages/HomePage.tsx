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
  return (
    <div>
      {/* ===== ПРИВЕТСТВИЕ (крупное) ===== */}
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1 style={{ fontSize: "56px", fontWeight: "bold", marginBottom: "15px" }}>
          ✈️ TripPlanner
        </h1>
        <p style={{ fontSize: "22px", color: "#555", marginBottom: "10px" }}>
          Ваш личный помощник в организации путешествий
        </p>
        <p style={{ fontSize: "16px", color: "#888" }}>
          Создавайте маршруты, планируйте дни, ничего не забывайте
        </p>
        <div style={{ 
          marginTop: "25px", 
          padding: "15px", 
          backgroundColor: "#e8f4f8", 
          borderRadius: "12px",
          fontSize: "16px",
          color: "#2c6e9e"
        }}>
          💡 Просто добавьте поездку — и она сохранится в вашем браузере
        </div>
      </div>

      {/* ===== ПОПУЛЯРНЫЕ НАПРАВЛЕНИЯ ===== */}
      <div style={{ marginBottom: "60px" }}>
        <h2 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "15px", borderBottom: "3px solid #007bff", paddingBottom: "10px", display: "inline-block" }}>
          🌍 Популярные направления
        </h2>
        <p style={{ color: "#666", marginBottom: "30px", fontSize: "16px" }}>
          Вдохновляйтесь идеями для вашего следующего путешествия
        </p>
        <div style={{ 
          display: "grid", 
          gap: "30px", 
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" 
        }}>
          {recommendations.map((rec) => (
            <div key={rec.id} style={{ 
              border: "1px solid #e0e0e0", 
              borderRadius: "16px", 
              overflow: "hidden",
              backgroundColor: "white",
              transition: "transform 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
              <img 
                src={rec.image} 
                alt={rec.city}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://via.placeholder.com/500x300?text=" + rec.city;
                }}
              />
              <div style={{ padding: "16px" }}>
                <h3 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "8px" }}>
                  {rec.city}, {rec.country}
                </h3>
                <p style={{ fontSize: "14px", color: "#666", marginBottom: "10px", lineHeight: "1.5" }}>
                  {rec.reason}
                </p>
                <span style={{ fontSize: "13px", color: "#007bff" }}>
                  ✨ Рекомендуем
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};