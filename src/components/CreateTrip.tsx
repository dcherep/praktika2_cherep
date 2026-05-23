import { useState } from "react";
import { createTrip } from "../api/trips";

interface CreateTripProps {
  onSuccess: () => void;
}

export const CreateTrip = ({ onSuccess }: CreateTripProps) => {
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createTrip({ title, city, start_date: startDate, end_date: endDate });
    onSuccess();
    setTitle("");
    setCity("");
    setStartDate("");
    setEndDate("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ border: "1px solid #ddd", padding: "25px", borderRadius: "16px", marginBottom: "30px", backgroundColor: "#f9f9f9" }}
    >
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>➕ Новая поездка</h2>
      <input
        type="text"
        placeholder="Название поездки"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "15px", border: "1px solid #ccc", borderRadius: "8px", fontSize: "16px" }}
        required
      />
      <input
        type="text"
        placeholder="Город"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "15px", border: "1px solid #ccc", borderRadius: "8px", fontSize: "16px" }}
        required
      />
      <input
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "15px", border: "1px solid #ccc", borderRadius: "8px", fontSize: "16px" }}
        required
      />
      <input
        type="date"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
        style={{ width: "100%", padding: "12px", marginBottom: "15px", border: "1px solid #ccc", borderRadius: "8px", fontSize: "16px" }}
        required
      />
      <button
        type="submit"
        style={{ backgroundColor: "#007bff", color: "white", padding: "12px 20px", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "16px", fontWeight: "bold" }}
      >
        Создать поездку
      </button>
    </form>
  );
};