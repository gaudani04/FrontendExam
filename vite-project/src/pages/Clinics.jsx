import React, { useEffect, useState } from 'react'
import {getAllUsers,getAllClinics} from '../services/adminService'
import { Button, Paper, Table, TableContainer, Typography,TableHead,TableRow,TableCell,TableBody } from '@mui/material';
const Clinics = () => {
    const [clinics,setClinics] = useState({});
    const [error,setError] = useState(null);

    useEffect(()=>{
        getClinics();
    },[])

    const getClinics = async()=>{
        const res = await getAllClinics();
        console.log('====================================');
        console.log(res);
        console.log('====================================');
        if(res.error){
            setError(res);
            return;
        }
        setClinics(res);

    }

    const handleAdd =()=>{

    }
      const handleEdit =()=>{

    }

    const handleDelete=()=>{
        
    }

  return (
     <div style={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>
        Clinics
      </Typography>

      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
        Add Clinic
      </Button>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Clinic ID</TableCell>
              <TableCell>Clinic Name</TableCell>
              <TableCell>Code</TableCell>
              <TableCell>TotalUsers</TableCell>
              <TableCell>AppointmentCount</TableCell>
              <TableCell>QueueCount</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
          
            {Object.values(clinics).map((clinic) => (
              <TableRow key={clinic.id}>
                <TableCell>{clinic.id}</TableCell>
                <TableCell>{clinic.name}</TableCell>
                <TableCell>{clinic.code}</TableCell>
                <TableCell>{clinic.userCount}</TableCell>
                <TableCell>{clinic.appointmentCount}</TableCell>
                <TableCell>{clinic.queueCount}</TableCell>
               
                
                <TableCell>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handleEdit()}
                    sx={{ mr: 1 }}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => handleDelete()}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog for Add/Edit */}
      {/* <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>{editTable ? "Edit Table" : "Add Table"}</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Table Number"
            type="number"
            fullWidth
            name="TableNumber"
            value={formData.TableNumber}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            label="Capacity"
            type="number"
            fullWidth
            name="TableCapacity"
            value={formData.TableCapacity}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            label="Status"
            fullWidth
            name="TableStatus"
            value={formData.TableStatus}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            label="Restaurant Name"
            fullWidth
            name="RestaurantName"
            value={formData.RestaurantName}
            onChange={handleChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            {editTable ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog> */}
    </div>
  )
}

export default Clinics
