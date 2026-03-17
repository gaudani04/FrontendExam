import {api} from './api'

export async function getReports() {
    const res = await api.get('/reports/my')
    return res.data;

}

export async function addReport(appointmentId,data) {
    const res = await api.post(`/reports/${appointmentId}`,data)
    return res.data;

}

