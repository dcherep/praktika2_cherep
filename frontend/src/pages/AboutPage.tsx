import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { StarRating } from "../components/StarRating";
import { getAverageRating, saveRating } from "../api/trips";

export const AboutPage = () => {
    const { theme } = useTheme();
    const [averageRating, setAverageRating] = useState(0);

    // Загружаем среднюю оценку при загрузке страницы
    useEffect(() => {
        const loadRating = async () => {
            try {
                const avg = await getAverageRating();
                setAverageRating(avg);
            } catch (err) {
                console.error('Ошибка загрузки оценки:', err);
            }
        };
        loadRating();
    }, []);

    const handleRate = async (rating: number) => {
        try {
            const newAvg = await saveRating(rating);
            setAverageRating(newAvg);
        } catch (err) {
            console.error('Ошибка сохранения оценки:', err);
        }
    };

    const containerStyle = {
        maxWidth: "800px",
        margin: "0 auto",
        backgroundColor: theme === "dark" ? "rgba(30,30,50,0.9)" : "rgba(255,255,255,0.95)",
        padding: "40px",
        borderRadius: "24px",
        color: theme === "dark" ? "#e0e0e0" : "#333",
        border: `1px solid ${theme === "dark" ? "#444" : "#ddd"}`,
        backdropFilter: "blur(4px)",
        boxShadow: theme === "dark" ? "0 8px 32px rgba(0,0,0,0.3)" : "0 8px 32px rgba(0,0,0,0.08)",
        lineHeight: "1.8",
    };

    return (
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "30px" }}>
            <h1 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "24px", color: theme === "dark" ? "#fff" : "#1a1a2e" }}>
                ℹ️ О проекте
            </h1>
            <div style={containerStyle}>
                <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "16px", color: theme === "dark" ? "#8bb9fe" : "#007bff" }}>
                    ✈️ TripPlanner
                </h2>
                <p style={{ marginBottom: "16px" }}>
                    <strong>TripPlanner</strong> — это веб-приложение для планирования путешествий, разработанное в рамках учебной практики по специальности <strong>«Информационные системы и программирование»</strong>.
                </p>
                <p style={{ marginBottom: "16px" }}>
                    Проект создан с целью помочь путешественникам организовать свои поездки: создавать маршруты, добавлять дни и события, вести чек-листы и отслеживать бюджет.
                </p>

                <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "24px", marginBottom: "12px", color: theme === "dark" ? "#8bb9fe" : "#007bff" }}>
                    🛠 Технологии
                </h3>
                <ul style={{ marginLeft: "20px", marginBottom: "20px" }}>
                    <li><strong>Frontend:</strong> React 18, TypeScript, Vite, React Router</li>
                    <li><strong>Backend:</strong> Node.js, Express</li>
                    <li><strong>База данных:</strong> PostgreSQL</li>
                    <li><strong>Карты:</strong> Leaflet + React-Leaflet</li>
                    <li><strong>Стили:</strong> Inline styles + адаптация под тёмную/светлую тему</li>
                    <li><strong>Версионный контроль:</strong> Git, GitHub</li>
                </ul>

                <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "24px", marginBottom: "12px", color: theme === "dark" ? "#8bb9fe" : "#007bff" }}>
                    📋 Функционал
                </h3>
                <ul style={{ marginLeft: "20px", marginBottom: "20px" }}>
                    <li>✅ Создание, просмотр, редактирование и удаление поездок</li>
                    <li>✅ Поиск, сортировка и фильтрация по статусу и городу</li>
                    <li>✅ Статусы поездок: запланирована / в процессе / завершена</li>
                    <li>✅ Чек-лист вещей для каждой поездки</li>
                    <li>✅ Тёмная и светлая тема</li>
                    <li>✅ Карта с отображением городов</li>
                    <li>✅ Пагинация (по 5 поездок на страницу)</li>
                    <li>✅ Советы от тур-агентов</li>
                </ul>

                <h3 style={{ fontSize: "20px", fontWeight: "bold", marginTop: "24px", marginBottom: "12px", color: theme === "dark" ? "#8bb9fe" : "#007bff" }}>
                    👩‍🎓 О разработчике
                </h3>
                <p>
                    <strong>Студентка:</strong> Черепенко Дарья Сергеевна<br />
                    <strong>Группа:</strong> ИП-31<br />
                    <strong>Специальность:</strong> 09.02.07 Информационные системы и программирование<br />
                    <strong>Руководитель практики:</strong> Прохорова Инесса Николаевна
                </p>
            </div>
             <div style={{ marginTop: "40px", borderTop: `1px solid ${theme === "dark" ? "#444" : "#ddd"}`, paddingTop: "24px" }}>
                    <h3 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "12px", color: theme === "dark" ? "#8bb9fe" : "#007bff" }}>
                        ⭐ Оцените проект
                    </h3>
                    <p style={{ marginBottom: "12px", color: theme === "dark" ? "#ccc" : "#555" }}>
                        Как вам TripPlanner? Поставьте оценку!
                    </p>
                    <StarRating onRate={handleRate} />
                    {averageRating > 0 && (
                        <p style={{ marginTop: "12px", fontSize: "14px", color: theme === "dark" ? "#aaa" : "#666" }}>
                            Средняя оценка проекта: <strong>{averageRating}</strong> из 5
                        </p>
                    )}
                </div>
        </div>
        
    );
};