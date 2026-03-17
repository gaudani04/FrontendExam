import React, { useEffect, useState } from 'react'
import { getAllUsers, insertUser } from '../services/adminService'
import { Button, Paper, Table, TableContainer, Typography, TableHead, TableRow, TableCell, TableBody, Dialog, DialogTitle, DialogContent, TextField, DialogActions } from '@mui/material';
import { addPrescription } from '../services/doctorService';
const AddPrescription = () => {
    const [users, setUsers] = useState([]);
    const [editUser, setEditUser] = useState(null);
    const [error, setError] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        medicines: [
            {
                name: "",
                dosage: "",
                duration: ""
            }
        ],
        notes: ""
    });

    useEffect(() => {
        getUsers();
    }, [])

    const getUsers = async () => {
        const res = await getAllUsers();
        console.log('====================================');
        console.log(res);
        console.log('====================================');
        if (res.error) {
            setError(res);
            return;
        }
        setUsers(res);

    }

    const handleAdd = (user) => {
        setSelectedUser(user);
        setOpen(true);
    }
    const handleEdit = () => {

    }

    const handleDelete = () => {

    }

    const handleChange = (idx,field,value) => {
        const updated = [...formData.medicines]
        updated[idx][field] = value;
        setFormData({
            ...formData,
            medicines:updated
        })
    };

    const handleAddMedicine = ()=>{
        setFormData({
            ...formData,
            medicines:[
                ...formData.medicines,
                {name:"",dosage:"",duration:""}
            ]
        })
    }
    const handleSubmit = async () => {
        
           const appointmentId = selectedUser?.id;
           const res = await addPrescription(appointmentId,formData);
           if(res.error){
            setError(res.error);
           }
    }
    return (
        <div style={{ padding: "20px" }}>
            <Typography variant="h4" gutterBottom>
                Add Prescription
            </Typography>

            <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
                Add
            </Button>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>User ID</TableCell>
                            <TableCell>User Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Phone</TableCell>
                            <TableCell>Role</TableCell>
                            <TableCell>Actions</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.id}</TableCell>
                                <TableCell>{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>{user.phone}</TableCell>
                                <TableCell>{user.role}</TableCell>

                                <TableCell>
                                    <Button
                                        variant="outlined"
                                        size="small"
                                        onClick={() => handleAdd(user)}
                                        sx={{ mr: 1 }}
                                    >
                                        Add Prescription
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
                <DialogTitle>{editUser ? "Edit User" : "Add User"}</DialogTitle>
                <DialogContent>
                    {formData.medicines.map((medi, idx) => (
                        <div key={idx}>

                            <TextField
                                margin="dense"
                                label="Medicine Name"
                                type="text"
                                fullWidth
                                name="name"
                                value={medi.name}
                                onChange={(e)=>handleChange(idx,"name",e.target.value)}
                            />
                             <TextField
                                margin="dense"
                                label="Dosage"
                                fullWidth
                                name="dosage"
                                value={medi.dosage}
                                onChange={(e)=>handleChange(idx,"dosage",e.target.value)}
                            />
                             <TextField
                                margin="dense"
                                label="Duration"
                                type="text"
                                fullWidth
                                name="duration"
                                value={medi.duration}
                                onChange={(e)=>handleChange(idx,"duration",e.target.value)}
                            />
                        </div>
                    ))

                    }
                    <Button onClick={handleAddMedicine}>Add Medicine</Button>
                         <TextField
                                margin="dense"
                                label="note"
                                type="text"
                                fullWidth
                                name="note"
                                value={formData.notes}
                                onChange={(e)=>setFormData({...formData,notes:e.target.value})}
                            />
                  
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button variant="contained" onClick={handleSubmit}>
                        {editUser ? "Update" : "Add"}
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    )
}

export default AddPrescription
