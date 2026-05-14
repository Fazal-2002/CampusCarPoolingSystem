import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

const api = axios.create({ baseURL: BASE_URL });

// ── Users ──────────────────────────────────────────────
export const getUsers = () => api.get('/users');
export const getUserById = (id) => api.get(`/users/${id}`);
export const createUser = (data) => api.post('/users', data);
export const updateUser = (id, data) => api.put(`/users/${id}`, data);
export const deleteUser = (id) => api.delete(`/users/${id}`);

// ── Rides ──────────────────────────────────────────────
export const getRides = (params = {}) => api.get('/rides', { params });
export const getRideById = (id) => api.get(`/rides/${id}`);
export const createRide = (data) => api.post('/rides', data);
export const updateRide = (id, data) => api.put(`/rides/${id}`, data);
export const deleteRide = (id) => api.delete(`/rides/${id}`);

// ── Bookings ───────────────────────────────────────────
export const getBookings = () => api.get('/bookings');
export const getBookingById = (id) => api.get(`/bookings/${id}`);
export const createBooking = (data) => api.post('/bookings', data);
export const updateBooking = (id, data) => api.put(`/bookings/${id}`, data);
export const deleteBooking = (id) => api.delete(`/bookings/${id}`);
