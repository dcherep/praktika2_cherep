import { useEffect, useState } from "react";
import { getTrips, deleteTrip, updateTrip} from "../api/trips";
import type { Trip } from "../api/trips";

export const TripList = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [editForm, setEditForm] = useState({ title: "", city: "", start_date: "", end_date: "" });

  const loadTrips = async () => {
    const data = await getTrips();
    setTrips(data);
    setLoading(false);
  };

  const handleDelete = async (id: number) => {
    if (confirm("Удалить поездку?")) {
      await deleteTrip(id);
      loadTrips();
    }
  };

  const handleEdit = (trip: Trip) => {
    setEditingTrip(trip);
    setEditForm({
      title: trip.title,
      city: trip.city,
      start_date: trip.start_date,
      end_date: trip.end_date,
    });
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTrip) {
      await updateTrip(editingTrip.id, editForm);
      setEditingTrip(null);
      loadTrips();
    }
  };

  // Фильтрация по поиску
  const filteredTrips = trips.filter((trip) =>
    trip.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Сортировка по дате
  const sortedTrips = [...filteredTrips].sort((a, b) => {
    const dateA = new Date(a.start_date).getTime();
    const dateB = new Date(b.start_date).getTime();
    return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
  });

  useEffect(() => {
    loadTrips();
  }, []);

  if (loading) return <div style={{ textAlign: "center", padding: "30px", fontSize: "18px", color: "#666" }}>Загрузка...</div>;

  return (
    <div>
      {/* ===== ПОИСК И СОРТИРОВКА ===== */}
      <div style={{ display: "flex", gap: "15px", marginBottom: "25px", flexWrap: "wrap", alignItems: "center" }}>
        <input
          type="text"
          placeholder="🔍 Поиск по названию..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "16px" }}
        />
        <button
          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          style={{ padding: "12px 20px", backgroundColor: "#6c757d", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px" }}
        >
          {sortOrder === "asc" ? "📅 Сортировка: сначала ранние" : "📅 Сортировка: сначала поздние"}
        </button>
      </div>

      {/* ===== СТАТИСТИКА ===== */}
      <div style={{ marginBottom: "20px", fontSize: "16px", color: "#666", textAlign: "right" }}>
        📊 Всего поездок: {sortedTrips.length}
      </div>

      {/* ===== СПИСОК ПОЕЗДОК ===== */}
      {sortedTrips.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px", backgroundColor: "#f5f5f5", borderRadius: "16px" }}>
          <p style={{ fontSize: "18px" }}>✈️ Поездок не найдено</p>
          <p style={{ fontSize: "14px", color: "#666" }}>Попробуйте изменить поиск</p>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "20px", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}>
          {sortedTrips.map((trip) => (
            <div key={trip.id} style={{ border: "1px solid #ddd", borderRadius: "16px", padding: "20px", backgroundColor: "white" }}>
              <h3 style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "12px" }}>{trip.title}</h3>
              <p style={{ fontSize: "16px", color: "#555", marginBottom: "8px" }}>📍 {trip.city}</p>
              <p style={{ fontSize: "14px", color: "#888", marginBottom: "15px" }}>
                📅 {trip.start_date} → {trip.end_date}
              </p>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => handleEdit(trip)}
                  style={{ backgroundColor: "#ffc107", color: "#333", border: "none", padding: "8px 16px", borderRadius: "8px", cursor: "pointer", fontSize: "14px" }}
                >
                  ✏️ Редактировать
                </button>
                <button
                  onClick={() => handleDelete(trip.id)}
                  style={{ backgroundColor: "#dc3545", color: "white", border: "none", padding: "8px 16px", borderRadius: "8px", cursor: "pointer", fontSize: "14px" }}
                >
                  🗑️ Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ===== МОДАЛЬНОЕ ОКНО РЕДАКТИРОВАНИЯ ===== */}
      {editingTrip && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
        }}>
          <form onSubmit={handleUpdate} style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "16px",
            width: "400px",
            maxWidth: "90%",
          }}>
            <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>✏️ Редактировать поездку</h2>
            <input
              type="text"
              placeholder="Название"
              value={editForm.title}
              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #ccc" }}
              required
            />
            <input
              type="text"
              placeholder="Город"
              value={editForm.city}
              onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
              style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #ccc" }}
              required
            />
            <input
              type="date"
              value={editForm.start_date}
              onChange={(e) => setEditForm({ ...editForm, start_date: e.target.value })}
              style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #ccc" }}
              required
            />
            <input
              type="date"
              value={editForm.end_date}
              onChange={(e) => setEditForm({ ...editForm, end_date: e.target.value })}
              style={{ width: "100%", padding: "10px", marginBottom: "15px", borderRadius: "8px", border: "1px solid #ccc" }}
              required
            />
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="submit" style={{ flex: 1, backgroundColor: "#007bff", color: "white", padding: "10px", borderRadius: "8px", border: "none", cursor: "pointer" }}>
                Сохранить
              </button>
              <button type="button" onClick={() => setEditingTrip(null)} style={{ flex: 1, backgroundColor: "#6c757d", color: "white", padding: "10px", borderRadius: "8px", border: "none", cursor: "pointer" }}>
                Отмена
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};