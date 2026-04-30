import api from "./axios";

export const createReservation = (data) => api.post("/reservations", data);
export const getMyReservations = () => api.get("/reservations/my-reservations");
export const getAllReservations = () => api.get("/reservations");
export const updateReservationStatus = (id, data) => api.put(`/reservations/${id}/status`, data);
