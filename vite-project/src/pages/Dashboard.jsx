import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider';


const Dashboard = () => {
const {user} = useAuth()
  return (
    <div>
      dashboard welcome home {user?.name} ({user?.role})
    </div>
  )
}

export default Dashboard
