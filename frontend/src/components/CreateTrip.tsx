import { useState } from "react";
import { createTrip} from "../api/trips";
import type { TripStatus } from "../api/trips";
import { useTheme } from '../context/ThemeContext';

interface CreateTripProps {
    onSuccess: () => void;
}

export const CreateTrip = ({ onSuccess }: CreateTripProps) => {
    const { theme } = useTheme();
    const [title, setTitle] = useState("");
    const [city, setCity] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [status, setStatus] = useState<TripStatus>("planned");
    const [errors, setErrors] = useState<{ title?: string; city?: string; dates?: string }>({});

    const validate = () => {
        const newErrors: { title?: string; city?: string; dates?: string } = {};
        if (!title.trim()) newErrors.title = "Введите название";
        if (title.length > 100) newErrors.title = "Название не длиннее 100 символов";
        if (!city.trim()) newErrors.city = "Введите город";
        if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
            newErrors.dates = "Дата начала не может быть позже даты окончания";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        await createTrip({ title, city, start_date: startDate, end_date: endDate, status });
        onSuccess();
        setTitle("");
        setCity("");
        setStartDate("");
        setEndDate("");
        setStatus("planned");
    };

    return (
        <form onSubmit={handleSubmit} style={{
            border: `1px solid ${theme === "dark" ? "#444" : "#ddd"}`,
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "30px",
            backgroundColor: theme === 'dark' ? '#2d2d3a' : '#f9f9f9',
            color: theme === 'dark' ? '#e0e0e0' : '#333',
        }}>
            <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px", color: theme === "dark" ? "#fff" : "#333" }}>
                ➕ Новая поездка
            </h2>

            <input
                type="text"
                placeholder="Название поездки"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{
                    width: "100%",
                    padding: "12px",
                    marginBottom: "8px",
                    borderRadius: "8px",
                    border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                    backgroundColor: theme === "dark" ? "#1a1a2e" : "white",
                    color: theme === "dark" ? "#e0e0e0" : "#333",
                    fontSize: "16px",
                }}
            />
            {errors.title && <p style={{ color: "#dc3545", fontSize: "12px", marginBottom: "10px" }}>{errors.title}</p>}

            <input
                type="text"
                placeholder="Город"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                style={{
                    width: "100%",
                    padding: "12px",
                    marginBottom: "8px",
                    borderRadius: "8px",
                    border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                    backgroundColor: theme === "dark" ? "#1a1a2e" : "white",
                    color: theme === "dark" ? "#e0e0e0" : "#333",
                    fontSize: "16px",
                }}
            />
            {errors.city && <p style={{ color: "#dc3545", fontSize: "12px", marginBottom: "10px" }}>{errors.city}</p>}

            <div style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
                <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    style={{
                        flex: 1,
                        padding: "12px",
                        borderRadius: "8px",
                        border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                        backgroundColor: theme === "dark" ? "#1a1a2e" : "white",
                        color: theme === "dark" ? "#e0e0e0" : "#333",
                        fontSize: "16px",
                    }}
                />
                <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    style={{
                        flex: 1,
                        padding: "12px",
                        borderRadius: "8px",
                        border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                        backgroundColor: theme === "dark" ? "#1a1a2e" : "white",
                        color: theme === "dark" ? "#e0e0e0" : "#333",
                        fontSize: "16px",
                    }}
                />
            </div>
            {errors.dates && <p style={{ color: "#dc3545", fontSize: "12px", marginBottom: "10px" }}>{errors.dates}</p>}

            <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TripStatus)}
                style={{
                    width: "100%",
                    padding: "12px",
                    marginBottom: "15px",
                    borderRadius: "8px",
                    border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                    backgroundColor: theme === "dark" ? "#1a1a2e" : "white",
                    color: theme === "dark" ? "#e0e0e0" : "#333",
                    fontSize: "16px",
                }}
            >
                <option value="planned">🟢 Запланирована</option>
                <option value="in_progress">🔵 В процессе</option>
                <option value="completed">🟠 Завершена</option>
            </select>

            <button
                type="submit"
                style={{
                    backgroundColor: "#007bff",
                    color: "white",
                    padding: "12px 20px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "16px",
                    fontWeight: "bold",
                }}
            >
                Создать поездку
            </button>
        </form>
    );
};