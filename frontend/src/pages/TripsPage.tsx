import { useState } from "react";
import { CreateTrip } from "../components/CreateTrip";
import { TripList } from "../components/TripList";
import { useTheme } from "../context/ThemeContext";

interface TripsPageProps {
    showToast?: (message: string, type: 'success' | 'error' | 'info') => void;
}

export const TripsPage = ({ showToast = () => {} }: TripsPageProps) => {
    const [refreshKey, setRefreshKey] = useState(0);
    const { theme } = useTheme();

    const pageStyle = {
        minHeight: "100vh",
        backgroundColor: theme === "dark" ? "#1a1a2e" : "#f0f2f5",
        padding: "20px",
    };

    const handleSuccess = () => {
        setRefreshKey((prev) => prev + 1);
        if (showToast) showToast("Поездка создана!", "success");
    };

    return (
        <div style={pageStyle}>
            <h2 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "25px", color: theme === "dark" ? "#fff" : "#333" }}>
                🗺️ Мои поездки
            </h2>
            <CreateTrip onSuccess={handleSuccess} />
            <TripList key={refreshKey} showToast={showToast} />
        </div>
    );
};