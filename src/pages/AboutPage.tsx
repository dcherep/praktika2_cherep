export const AboutPage = () => {
  return (
    <div style={{ maxWidth: "700px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "25px" }}>
        ℹ️ О проекте
      </h2>
      <div style={{ backgroundColor: "#f9f9f9", padding: "30px", borderRadius: "16px", lineHeight: "1.8", fontSize: "16px" }}>
        <p style={{ marginBottom: "20px", fontSize: "16px" }}>
          <strong>TripPlanner</strong> — это веб-приложение для планирования путешествий, 
          разработанное в рамках учебной практики по специальности 
          «Информационные системы и программирование».
        </p>
        <p style={{ marginBottom: "20px", fontSize: "16px" }}>
          <strong>Функционал:</strong>
        </p>
        <ul style={{ marginLeft: "25px", marginBottom: "20px", fontSize: "16px" }}>
          <li>✅ Создание поездок (название, город, даты)</li>
          <li>✅ Просмотр списка поездок</li>
          <li>✅ Удаление поездок</li>
          <li>✅ Сохранение данных в браузере (localStorage)</li>
        </ul>
        <p style={{ marginBottom: "20px", fontSize: "16px" }}>
          <strong>Технологии:</strong> React, TypeScript, Vite.
        </p>
        <p style={{ fontSize: "16px" }}>
          <strong>Студентка:</strong> Черепенко Дарья Сергеевна, группа ИП-31
        </p>
      </div>
    </div>
  );
};