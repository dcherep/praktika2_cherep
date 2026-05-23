import { useState } from "react";
import { CreateTrip } from "../components/CreateTrip";
import { TripList } from "../components/TripList";

export const TripsPage = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div>
      <h2 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "25px" }}>
        🗺️ Мои поездки
      </h2>
      <CreateTrip onSuccess={() => setRefreshKey((prev) => prev + 1)} />
      <TripList key={refreshKey} />
    </div>
  );
};