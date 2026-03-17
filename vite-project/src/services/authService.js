import { api } from "./api"

export const loginService = async(data)=>{
    const res =await api.post("/auth/login",data);
    console.log('====================================');
    console.log(res.data.token);
    console.log(res.data.user);
    console.log('====================================');
    if(!res.data.error){
        localStorage.setItem("token",res.data.token);
        localStorage.setItem("user",JSON.stringify(res.data.user));
    }
    return res.data;
}


export const logoutService = ()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("user");
}

export const getUserData = ()=>{
    return JSON.parse(localStorage.getItem("user"));
}

export const getToken = ()=>{
    return localStorage.getItem("token");
}