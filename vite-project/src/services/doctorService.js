import { api } from "./api";

export async function addPrescription(appointmentId,data){
    const res = await api.post(`prescriptions/${appointmentId}`,data);
    return res.data;
}

export async function getQueue(){
    const res = await api.get('/doctor/queue');
    return res.data;
}