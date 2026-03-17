import { api } from "./api";

export const getAllUsers = async()=>{
    const res = await api.get('/admin/users');
    return res.data;
}

export const getAllClinics = async()=>{
    const res = await api.get('/admin/clinic');
    return res.data;
}

export const insertUser = async(data)=>{
    const res = await api.post('/admin/users',data);
    return res.data;
}

