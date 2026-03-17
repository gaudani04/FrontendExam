import React, { useEffect, useState } from 'react'
import { bookAppointment, getMyAppointments } from '../services/patientService'
import { Button, Paper, Table, TableContainer, Typography, TableHead, TableRow, TableCell, TableBody, Dialog, DialogTitle, DialogContent, TextField, DialogActions, MenuItem } from '@mui/material';

const Appointments = () => {
    const [appointments, setAppointmnet] = useState([]);
    // const [editUser,setEditUser] = useState(null);
    const [error, setError] = useState(null);
    const [editAppointment, setEditAppointment] = useState(null);
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        appointmentDate: "",
        timeSlot: ""
    });
    const timeSlots = [
      
        "09:15-09:30",
        "09:30-09:45",
        "09:45-10:00",

        "10:00-10:15",
        "10:15-10:30",
        "10:30-10:45",
        "10:45-11:00",

        "11:00-11:15",
        "11:15-11:30",
        "11:30-11:45",
        "11:45-12:00",

    ];

    useEffect(() => {
        getAppo();
    }, [])

    const getAppo = async () => {
        const res = await getMyAppointments();
        console.log('====================================');
        console.log(res);
        console.log('====================================');
        if (res.error) {
            setError(res);
            return;
        }
        setAppointmnet(res);

    }

    const handleAdd = () => {
        setOpen(true);
    }
    const handleEdit = () => {

    }

    const handleDelete = () => {

    }
    const handleSubmit = async() => {
        const newApp = {
                ...formData
              };
              setAppointmnet([...appointments, newApp]);
              const res = await bookAppointment(newApp);
              if (res.error) setError(res.error);
              else getAppo();
              setOpen(false);
    }
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    return (
        <div style={{ padding: "20px" }}>
            <Typography variant="h4" gutterBottom>
                Appointment
            </Typography>

            <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
                Book Appointmnet
            </Button>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>appointmentDate</TableCell>
                            <TableCell>timeSlot</TableCell>
                            <TableCell>status</TableCell>
                            <TableCell>patientId</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {appointments.map((appointment) => (
                            <TableRow key={appointment.id}>
                                <TableCell>{appointment.id}</TableCell>
                                <TableCell>{appointment.appointmentDate}</TableCell>
                                <TableCell>{appointment.timeSlot}</TableCell>
                                <TableCell>{appointment.status}</TableCell>
                                <TableCell>{appointment.patientId}</TableCell>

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
            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>{editAppointment ? "Edit User" : "Add User"}</DialogTitle>
                <DialogContent>
                    <TextField
                        margin="dense"

                        type="date"
                        fullWidth
                        name="appointmentDate"
                        value={formData.appointmentDate}
                        onChange={handleChange}
                    />
                    <TextField
                        margin="dense"
                        label="Time Slot"
                        select
                        fullWidth
                        name="timeSlot"
                        value={formData.timeSlot}
                        onChange={handleChange}
                    >
                        {timeSlots.map((slot, index) => (
                            <MenuItem key={index} value={slot}>
                                {slot}
                            </MenuItem>
                        ))}
                    </TextField>

                    
                
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleSubmit}>
                        {editAppointment ? "Update" : "Add"}
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    )
}

export default Appointments
