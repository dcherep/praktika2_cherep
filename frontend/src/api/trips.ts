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