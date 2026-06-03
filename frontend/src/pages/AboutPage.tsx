import { useTheme } from "../context/ThemeContext";

export const AboutPage = () => {
    const { theme } = useTheme();

    const containerStyle = {
        maxWidth: "700px",
        margin: "0 auto",
        backgroundColor: theme === "dark" ? "#2d2d3a" : "#f9f9f9",
        padding: "30px",
        borderRadius: "16px",
        color: theme === "dark" ? "#e0e0e0" : "#333",
        border: `1px solid ${theme === "dark" ? "#444" : "#ddd"}`,
    };

    const pageStyle = {
        minHeight: "100vh",
        backgroundColor: theme === "dark" ? "#1a1a2e" : "#f0f2f5",
        padding: "20px",
    };

    return (
        <div style={pageStyle}>
            <h2 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "25px", color: theme === "dark" ? "#fff" : "#333" }}>
                ℹ️ О проекте
            </h2>
            <div style={containerStyle}>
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
                    <li>✅ Редактирование и удаление</li>
                    <li>✅ Поиск и сортировка</li>
                    <li>✅ Карта</li>
                    <li>✅ Тёмная тема</li>
                </ul>
                <p style={{ marginBottom: "20px", fontSize: "16px" }}>
                    <strong>Технологии:</strong> React, TypeScript, Vite, Leaflet.
                </p>
                <p style={{ fontSize: "16px" }}>
                    <strong>Студентка:</strong> Черепенко Дарья Сергеевна, группа ИП-31
                </p>
            </div>
        </div>
    );
};