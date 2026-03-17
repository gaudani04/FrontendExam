import { api } from "./api";

export async function getMyAppointments() {
    const res = await api.get('/appointments/my');
    return res.data;
}

export async function bookAppointment(data) {
    const res = await api.post('/appointments',data)
    return res.data;
}