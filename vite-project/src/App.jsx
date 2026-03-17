import { useState } from 'react'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Login from './pages/Login'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import { AuthProvider } from './context/AuthProvider'
import ProtectedRoute from './components/ProtectedRoute'

import Users from './pages/Users'
import Clinics from './pages/Clinics'
import Appointments from './pages/Appointments'
import AddPrescription from './pages/AddPrescription'


function App() {

  return (
   <>
   <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ProtectedRoute><Layout/></ProtectedRoute>}>
        <Route path='/login' element={<Login/>}/>
        <Route path='/admin/users' element={<Users/>}/>
        <Route path='/admin/clinic' element={<Clinics/>}/>
        <Route path='/appointments/my' element={<Appointments/>}/>
        {/* <Route path="/prescriptions/:appointmentId" element={<AddPrescription/>}/> */}


        <Route index element={<Dashboard/>}/>
       

        </Route>
      </Routes>
    </BrowserRouter>
    </AuthProvider>
   </>
  )
}

export default App
