import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider';

function ProtectedRoute ({children,allowedRoles=[]}){
    const navigate = useNavigate();
    const {isAuthenticated,loading,user} = useAuth();
    
    useEffect(()=>{
        if(!loading && !isAuthenticated){
        navigate('/login');
    }
    },[loading])
    if(allowedRoles.length>0 && !allowedRoles.includes(user.userRole)){
        navigate('/');
    }

 return children;
}

export default ProtectedRoute
