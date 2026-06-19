import axios from 'axios';

const API_URL = 'http://localhost:5000/trips';

export type TripStatus = 'planned' | 'in_progress' | 'completed';

export type Trip = {
    id: number;
    title: string;
    city: string;
    start_date: string;
    end_date: string;
    status: TripStatus;
};

export const getTrips = async (): Promise<Trip[]> => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const createTrip = async (trip: Omit<Trip, 'id'>): Promise<Trip> => {
    const response = await axios.post(API_URL, trip);
    return response.data;
};

export const updateTrip = async (id: number, trip: Omit<Trip, 'id'>): Promise<Trip> => {
    const response = await axios.put(`${API_URL}/${id}`, trip);
    return response.data;
};

export const deleteTrip = async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
};
// ===== ЧЕК-ЛИСТ =====

export const getChecklist = async (tripId: number) => {
    const response = await axios.get(`http://localhost:5000/trips/${tripId}/checklist`);
    return response.data;
};

export const addChecklistItem = async (tripId: number, text: string) => {
    const response = await axios.post('http://localhost:5000/checklist', { trip_id: tripId, text });
    return response.data;
};

export const updateChecklistItem = async (id: number, is_checked: boolean) => {
    const response = await axios.patch(`http://localhost:5000/checklist/${id}`, { is_checked });
    return response.data;
};

export const deleteChecklistItem = async (id: number) => {
    await axios.delete(`http://localhost:5000/checklist/${id}`);
};
// ===== ОЦЕНКА ПРОЕКТА =====

export const getAverageRating = async (): Promise<number> => {
    const response = await axios.get('http://localhost:5000/ratings/average');
    return response.data.average;
};

export const saveRating = async (rating: number): Promise<number> => {
    const response = await axios.post('http://localhost:5000/ratings', { rating });
    return response.data.average;
};