import { useEffect, useState } from "react";
import { getTrips, deleteTrip, updateTrip } from "../api/trips";
import type { Trip, TripStatus } from "../api/trips";
import { useTheme } from "../context/ThemeContext";
import { Checklist } from "./Checklist";

interface TripListProps {
    showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

const getStatusStyle = (status: TripStatus | undefined) => {
    if (!status || status === 'planned') {
        return { text: '🟢 Запланирована', bg: '#d4edda', color: '#155724' };
    }
    if (status === 'in_progress') {
        return { text: '🔵 В процессе', bg: '#cce5ff', color: '#004085' };
    }
    if (status === 'completed') {
        return { text: '🟠 Завершена', bg: '#fff3cd', color: '#856404' };
    }
    return { text: '🟢 Запланирована', bg: '#d4edda', color: '#155724' };
};

export const TripList = ({ showToast }: TripListProps) => {
    const { theme } = useTheme();
    const [trips, setTrips] = useState<Trip[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState<"date" | "city">("date");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
    const [statusFilter, setStatusFilter] = useState<TripStatus | "all">("all");
    const [cityFilter, setCityFilter] = useState<string>("all");
    const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
    const [editForm, setEditForm] = useState({
        title: "",
        city: "",
        start_date: "",
        end_date: "",
        status: "planned" as TripStatus,
    });
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const loadTrips = async () => {
        const data = await getTrips();
        setTrips(data);
        setLoading(false);
    };

    const handleDelete = async (id: number) => {
        if (confirm("Удалить поездку?")) {
            await deleteTrip(id);
            await loadTrips();
            showToast("Поездка удалена", "success");
        }
    };

    const handleEdit = (trip: Trip) => {
        setEditingTrip(trip);
        setEditForm({
            title: trip.title,
            city: trip.city,
            start_date: trip.start_date,
            end_date: trip.end_date,
            status: trip.status || "planned",
        });
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (editingTrip) {
            await updateTrip(editingTrip.id, editForm);
            setEditingTrip(null);
            await loadTrips();
            showToast("Поездка обновлена", "success");
        }
    };

    const handleDuplicate = async (trip: Trip) => {
        const newTrip = {
            title: `${trip.title} (копия)`,
            city: trip.city,
            start_date: trip.start_date,
            end_date: trip.end_date,
            status: trip.status || "planned",
        };
        await fetch("http://localhost:5000/trips", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newTrip),
        });
        await loadTrips();
        showToast("Поездка скопирована", "success");
    };

    // Фильтры
    const filteredByStatus = trips.filter((trip) => {
        const tripStatus = trip.status || "planned";
        return statusFilter === "all" || tripStatus === statusFilter;
    });
    const filteredByCity =
        cityFilter === "all"
            ? filteredByStatus
            : filteredByStatus.filter((trip) => trip.city === cityFilter);
    const filteredBySearch = filteredByCity.filter((trip) =>
        trip.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Сортировка
    const sortedTrips = [...filteredBySearch].sort((a, b) => {
        if (sortBy === "date") {
            const dateA = new Date(a.start_date).getTime();
            const dateB = new Date(b.start_date).getTime();
            return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
        } else {
            return sortOrder === "asc"
                ? a.city.localeCompare(b.city)
                : b.city.localeCompare(a.city);
        }
    });

    // Статистика
    const uniqueCities = [...new Set(trips.map((t) => t.city))];
    const longestTrip = trips.reduce((longest, trip) => {
        const daysA =
            (new Date(trip.end_date).getTime() - new Date(trip.start_date).getTime()) /
            (1000 * 3600 * 24);
        const daysB =
            (new Date(longest.end_date).getTime() - new Date(longest.start_date).getTime()) /
            (1000 * 3600 * 24);
        return daysA > daysB ? trip : longest;
    }, trips[0] || null);

    useEffect(() => {
        loadTrips();
    }, []);

    // Пагинация
    const totalPages = Math.ceil(sortedTrips.length / itemsPerPage);
    const currentTrips = sortedTrips.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    if (loading)
        return (
            <div style={{ textAlign: "center", padding: "30px", fontSize: "18px", color: theme === "dark" ? "#aaa" : "#666" }}>
                Загрузка...
            </div>
        );

    // Фильтр по статусу (кнопки)
    const statusButtons = [
        { value: 'all', label: '📌 Все', color: '#6c757d' },
        { value: 'planned', label: '🟢 Запланирована', color: '#28a745' },
        { value: 'in_progress', label: '🔵 В процессе', color: '#007bff' },
        { value: 'completed', label: '🟠 Завершена', color: '#fd7e14' },
    ];

    return (
        <div>
            {/* Статистика */}
            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    flexWrap: "wrap",
                    marginBottom: "25px",
                    padding: "15px",
                    backgroundColor: theme === "dark" ? "#2d2d3a" : "#f0f8ff",
                    borderRadius: "16px",
                    border: `1px solid ${theme === "dark" ? "#444" : "#ddd"}`,
                    color: theme === "dark" ? "#e0e0e0" : "#333",
                }}
            >
                <div><strong>📊 Всего поездок:</strong> {trips.length}</div>
                <div><strong>🌍 Городов:</strong> {uniqueCities.length}</div>
                {longestTrip && (
                    <div>
                        <strong>⏱️ Самая длительная:</strong> {longestTrip.title} (
                        {Math.ceil(
                            (new Date(longestTrip.end_date).getTime() - new Date(longestTrip.start_date).getTime()) /
                                (1000 * 3600 * 24)
                        ) + 1} дн.)
                    </div>
                )}
            </div>

            {/* Фильтры */}
            <div
                style={{
                    display: "flex",
                    gap: "15px",
                    marginBottom: "25px",
                    flexWrap: "wrap",
                    alignItems: "center",
                }}
            >
                <input
                    type="text"
                    placeholder="🔍 Поиск по названию..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        flex: 2,
                        padding: "10px",
                        borderRadius: "8px",
                        border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                        backgroundColor: theme === "dark" ? "#2d2d3a" : "white",
                        color: theme === "dark" ? "#e0e0e0" : "#333",
                    }}
                />
                <select
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                    style={{
                        padding: "10px",
                        borderRadius: "8px",
                        border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                        backgroundColor: theme === "dark" ? "#2d2d3a" : "white",
                        color: theme === "dark" ? "#e0e0e0" : "#333",
                    }}
                >
                    <option value="all">🏙️ Все города</option>
                    {uniqueCities.map((city) => (
                        <option key={city} value={city}>{city}</option>
                    ))}
                </select>

                {/* Кнопки фильтра по статусу */}
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {statusButtons.map((btn) => (
                        <button
                            key={btn.value}
                            onClick={() => setStatusFilter(btn.value as TripStatus | "all")}
                            style={{
                                padding: "8px 16px",
                                backgroundColor: statusFilter === btn.value ? btn.color : (theme === "dark" ? "#2d2d3a" : "#f0f0f0"),
                                color: statusFilter === btn.value ? "white" : (theme === "dark" ? "#aaa" : "#333"),
                                border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                                borderRadius: "20px",
                                cursor: "pointer",
                                fontSize: "14px",
                                fontWeight: statusFilter === btn.value ? "bold" : "normal",
                                transition: "all 0.2s",
                            }}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>

                <button
                    onClick={() => setSortBy(sortBy === "date" ? "city" : "date")}
                    style={{
                        padding: "10px 15px",
                        backgroundColor: "#6c757d",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                    }}
                >
                    Сортировать по: {sortBy === "date" ? "📅 дате" : "📍 городу"}
                </button>
                <button
                    onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                    style={{
                        padding: "10px 15px",
                        backgroundColor: "#6c757d",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                    }}
                >
                    {sortOrder === "asc" ? "🔼 по возрастанию" : "🔽 по убыванию"}
                </button>
            </div>

            {/* Список поездок */}
            {sortedTrips.length === 0 ? (
                <div
                    style={{
                        textAlign: "center",
                        padding: "60px",
                        backgroundColor: theme === "dark" ? "#2d2d3a" : "#f5f5f5",
                        borderRadius: "16px",
                        border: `1px solid ${theme === "dark" ? "#444" : "#ddd"}`,
                        color: theme === "dark" ? "#e0e0e0" : "#666",
                    }}
                >
                    <p style={{ fontSize: "18px" }}>✈️ Поездок не найдено</p>
                    <p style={{ fontSize: "14px" }}>Попробуйте изменить фильтры</p>
                </div>
            ) : (
                <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))" }}>
                    {currentTrips.map((trip) => {
                        const start = new Date(trip.start_date);
                        const end = new Date(trip.end_date);
                        const daysCount = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
                        const statusStyle = getStatusStyle(trip.status);

                        return (
                            <div
                                key={trip.id}
                                style={{
                                    border: `1px solid ${theme === "dark" ? "#444" : "#ddd"}`,
                                    borderRadius: "16px",
                                    padding: "20px",
                                    backgroundColor: theme === "dark" ? "#2d2d3a" : "white",
                                    color: theme === "dark" ? "#e0e0e0" : "#333",
                                }}
                            >
                                <h3 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "12px", color: theme === "dark" ? "#fff" : "#333" }}>
                                    {trip.title}
                                </h3>
                                <p style={{ fontSize: "16px", color: theme === "dark" ? "#aaa" : "#555", marginBottom: "8px" }}>
                                    📍 {trip.city}
                                </p>
                                <p style={{ fontSize: "14px", color: theme === "dark" ? "#888" : "#888", marginBottom: "8px" }}>
                                    📅 {new Date(trip.start_date).toLocaleDateString("ru-RU")} →{" "}
                                    {new Date(trip.end_date).toLocaleDateString("ru-RU")}
                                </p>
                                <p style={{ fontSize: "14px", color: "#4caf50", marginBottom: "15px", fontWeight: "bold" }}>
                                    ⏱️ Длительность: {daysCount} {daysCount === 1 ? "день" : daysCount < 5 ? "дня" : "дней"}
                                </p>
                                <div
                                    style={{
                                        marginBottom: "15px",
                                        padding: "8px",
                                        borderRadius: "8px",
                                        backgroundColor: statusStyle.bg,
                                        color: statusStyle.color,
                                        textAlign: "center",
                                    }}
                                >
                                    {statusStyle.text}
                                </div>

                                {/* ✅ ЧЕК-ЛИСТ */}
                                <Checklist
                                    tripId={trip.id}
                                />

                                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center", marginTop: "10px" }}>
                                    <select
                                        value={trip.status || "planned"}
                                        onChange={async (e) => {
                                            const newStatus = e.target.value as TripStatus;
                                            const updatedTrip = { ...trip, status: newStatus };
                                            await updateTrip(trip.id, updatedTrip);
                                            await loadTrips();
                                            showToast(`Статус изменён на ${newStatus === 'in_progress' ? '🔵 В процессе' : newStatus === 'completed' ? '🟠 Завершена' : '🟢 Запланирована'}`, 'success');
                                        }}
                                        style={{
                                            backgroundColor: theme === "dark" ? "#1a1a2e" : "white",
                                            color: theme === "dark" ? "#e0e0e0" : "#333",
                                            border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                                            borderRadius: "8px",
                                            padding: "6px 10px",
                                            fontSize: "14px",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <option value="planned">🟢 Запланирована</option>
                                        <option value="in_progress">🔵 В процессе</option>
                                        <option value="completed">🟠 Завершена</option>
                                    </select>
                                    <button
                                        onClick={() => handleEdit(trip)}
                                        style={{ backgroundColor: "#ffc107", padding: "8px 16px", border: "none", borderRadius: "8px", cursor: "pointer", color: "#333" }}
                                    >
                                        ✏️ Ред.
                                    </button>
                                    <button
                                        onClick={() => handleDuplicate(trip)}
                                        style={{ backgroundColor: "#17a2b8", color: "white", padding: "8px 16px", border: "none", borderRadius: "8px", cursor: "pointer" }}
                                    >
                                        📋 Копировать
                                    </button>
                                    <button
                                        onClick={() => handleDelete(trip.id)}
                                        style={{ backgroundColor: "#dc3545", color: "white", padding: "8px 16px", border: "none", borderRadius: "8px", cursor: "pointer" }}
                                    >
                                        🗑️ Удалить
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Пагинация */}
            {totalPages > 1 && (
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        gap: "10px",
                        marginTop: "20px",
                        alignItems: "center",
                    }}
                >
                    <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        style={{
                            padding: "8px 16px",
                            backgroundColor: currentPage === 1 ? "#ccc" : "#007bff",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            cursor: currentPage === 1 ? "not-allowed" : "pointer",
                        }}
                    >
                        ⬅ Назад
                    </button>
                    <span
                        style={{
                            padding: "8px 16px",
                            backgroundColor: theme === "dark" ? "#2d2d3a" : "#f0f0f0",
                            borderRadius: "8px",
                            border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                            color: theme === "dark" ? "#e0e0e0" : "#333",
                        }}
                    >
                        {currentPage} / {totalPages}
                    </span>
                    <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        style={{
                            padding: "8px 16px",
                            backgroundColor: currentPage === totalPages ? "#ccc" : "#007bff",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                        }}
                    >
                        Вперёд ➡
                    </button>
                </div>
            )}

            {/* Модальное окно редактирования */}
            {editingTrip && (
                <div
                    style={{
                        position: "fixed",
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: "rgba(0,0,0,0.7)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 1000,
                    }}
                >
                    <form
                        onSubmit={handleUpdate}
                        style={{
                            backgroundColor: theme === "dark" ? "#2d2d3a" : "white",
                            padding: "30px",
                            borderRadius: "16px",
                            width: "400px",
                            border: `1px solid ${theme === "dark" ? "#444" : "#ddd"}`,
                            color: theme === "dark" ? "#e0e0e0" : "#333",
                        }}
                    >
                        <h2 style={{ fontSize: "24px", marginBottom: "20px", color: theme === "dark" ? "#fff" : "#333" }}>✏️ Редактировать</h2>
                        <input
                            type="text"
                            placeholder="Название"
                            value={editForm.title}
                            onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                            style={{
                                width: "100%",
                                padding: "10px",
                                marginBottom: "15px",
                                borderRadius: "8px",
                                border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                                backgroundColor: theme === "dark" ? "#1a1a2e" : "white",
                                color: theme === "dark" ? "#e0e0e0" : "#333",
                            }}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Город"
                            value={editForm.city}
                            onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                            style={{
                                width: "100%",
                                padding: "10px",
                                marginBottom: "15px",
                                borderRadius: "8px",
                                border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                                backgroundColor: theme === "dark" ? "#1a1a2e" : "white",
                                color: theme === "dark" ? "#e0e0e0" : "#333",
                            }}
                            required
                        />
                        <input
                            type="date"
                            value={editForm.start_date}
                            onChange={(e) => setEditForm({ ...editForm, start_date: e.target.value })}
                            style={{
                                width: "100%",
                                padding: "10px",
                                marginBottom: "15px",
                                borderRadius: "8px",
                                border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                                backgroundColor: theme === "dark" ? "#1a1a2e" : "white",
                                color: theme === "dark" ? "#e0e0e0" : "#333",
                            }}
                            required
                        />
                        <input
                            type="date"
                            value={editForm.end_date}
                            onChange={(e) => setEditForm({ ...editForm, end_date: e.target.value })}
                            style={{
                                width: "100%",
                                padding: "10px",
                                marginBottom: "15px",
                                borderRadius: "8px",
                                border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                                backgroundColor: theme === "dark" ? "#1a1a2e" : "white",
                                color: theme === "dark" ? "#e0e0e0" : "#333",
                            }}
                            required
                        />
                        <select
                            value={editForm.status}
                            onChange={(e) => setEditForm({ ...editForm, status: e.target.value as TripStatus })}
                            style={{
                                width: "100%",
                                padding: "10px",
                                marginBottom: "15px",
                                borderRadius: "8px",
                                border: `1px solid ${theme === "dark" ? "#555" : "#ccc"}`,
                                backgroundColor: theme === "dark" ? "#1a1a2e" : "white",
                                color: theme === "dark" ? "#e0e0e0" : "#333",
                            }}
                        >
                            <option value="planned">🟢 Запланирована</option>
                            <option value="in_progress">🔵 В процессе</option>
                            <option value="completed">🟠 Завершена</option>
                        </select>
                        <div style={{ display: "flex", gap: "10px" }}>
                            <button
                                type="submit"
                                style={{
                                    flex: 1,
                                    backgroundColor: "#007bff",
                                    color: "white",
                                    padding: "10px",
                                    borderRadius: "8px",
                                    border: "none",
                                    cursor: "pointer",
                                }}
                            >
                                Сохранить
                            </button>
                            <button
                                type="button"
                                onClick={() => setEditingTrip(null)}
                                style={{
                                    flex: 1,
                                    backgroundColor: "#6c757d",
                                    color: "white",
                                    padding: "10px",
                                    borderRadius: "8px",
                                    border: "none",
                                    cursor: "pointer",
                                }}
                            >
                                Отмена
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};