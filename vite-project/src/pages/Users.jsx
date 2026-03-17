import React, { useEffect, useState } from 'react'
import {getAllUsers, insertUser} from '../services/adminService'
import { Button, Paper, Table, TableContainer, Typography,TableHead,TableRow,TableCell,TableBody, Dialog, DialogTitle, DialogContent, TextField, DialogActions } from '@mui/material';
const Users = () => {
    const [users,setUsers] = useState([]);
    const [editUser,setEditUser] = useState(null);
    const [error,setError] = useState(null);
    const [open,setOpen] = useState(false);
    const [formData, setFormData] = useState({
        name:"",
        email:"",
        password:"",
        phone:"",
        role:""
  });

    useEffect(()=>{
        getUsers();
    },[])

    const getUsers = async()=>{
        const res = await getAllUsers();
        console.log('====================================');
        console.log(res);
        console.log('====================================');
        if(res.error){
            setError(res);
            return;
        }
        setUsers(res);

    }

    const handleAdd =()=>{
        setOpen(true);
    }
      const handleEdit =()=>{

    }

    const handleDelete=()=>{
        
    }

   const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

    const handleSubmit = async()=>{
        if (editUser) {
      setUsers(
        users.map((t) =>
          t.id === editUser.id ? { ...t, ...formData } : t
        )
      );
    } else {
      const newUser = {
        ...formData
      };
      setUsers([...users, newUser]);
      const res = await insertUser(newUser);
      if (res.error) setError(res.error);
      else getUsers();
    }
    setOpen(false);
    }
  return (
     <div style={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>
        Users
      </Typography>

      <Button variant="contained" color="primary" onClick={handleAdd} sx={{ mb: 2 }}>
        Add User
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
        <DialogTitle>{editUser ? "Edit User" : "Add User"}</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Name"
            type="text"
            fullWidth
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            label="Email"
            type="Email"
            fullWidth
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            label="Password"
            fullWidth
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            label="Phone Number"
            fullWidth
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            label="Role"
            fullWidth
            name="role"
            value={formData.role}
            onChange={handleChange}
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

export default Users
