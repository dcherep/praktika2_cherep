const STORAGE_KEY = "trips";

export type Trip = {
  id: number;
  title: string;
  city: string;
  start_date: string;
  end_date: string;
};

export const getTrips = async (): Promise<Trip[]> => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const createTrip = async (trip: Omit<Trip, "id">): Promise<Trip> => {
  const trips = await getTrips();
  const newTrip = { ...trip, id: Date.now() };
  trips.push(newTrip);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  return newTrip;
};

export const updateTrip = async (id: number, updatedTrip: Omit<Trip, "id">): Promise<Trip> => {
  const trips = await getTrips();
  const index = trips.findIndex((trip) => trip.id === id);
  if (index !== -1) {
    trips[index] = { ...updatedTrip, id };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
    return trips[index];
  }
  throw new Error("Поездка не найдена");
};

export const deleteTrip = async (id: number): Promise<void> => {
  const trips = await getTrips();
  const filtered = trips.filter((trip) => trip.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};