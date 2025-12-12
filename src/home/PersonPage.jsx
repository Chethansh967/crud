import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Grid, height } from '@mui/system';
import TableContainer from '@mui/material/TableContainer';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import TextField from '@mui/material/TextField';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Checkbox from '@mui/material/Checkbox';
import axios, { Axios } from 'axios';
import { useNavigate } from 'react-router-dom';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  height:500
};


function PersonPage() {
  const navigate=useNavigate()
    const[open,setOpen]=useState(true)
    const handleClose=()=>{
        setOpen(false)
    }
    const[formData,setFormdata]=useState({
      name:'',
      lastName:'',
      age:'',
      city:'',
      email:'',
      mobile:'',
      password:''
    })
    const[confirmPassword,setConfirmPassword]=useState('');
    const[errors,setErrors]=useState({})

    const handleChange=(e)=>{
      const{name,value}=e.target;
      setFormdata({
        ...formData,
        [name]:value
      })
    }

    const handleFormSubmit=(e)=>{
      e.preventDefault();
       const newErrors={}
       if(!formData.name.trim()){
        newErrors.name="Please enter the name";
       }
       if(!formData.lastName.trim()){
        newErrors.lastNam="Please enter the lastname";
       }
       if(!formData.city.trim()){
        newErrors.city="Please enter the city";
       }
       if(!formData.age.trim()){
        newErrors.age="Please enter the age";
       }
       if(!formData.email){
        newErrors.email="Please enter valid email";
       }
       if(!formData.mobile){
        newErrors.mobile="Please enter valid mobile";
       }
       if(formData.password!==formData.confirmPassword){
        newErrors.password="Please enter valid password";
       }
    setErrors(newErrors);
       if(Object.keys(newErrors).length===0){
        axios.post("http://localhost:8080/api/v1/create",formData)
        .then((response)=>{
          if(response.status==200 || response.status==201){
            handleClose()
            navigate("/")
          }
        })
        .catch((error)=>{
          console.error("error")
        })
             
       }
    }
  return (
    <>
       
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style} component="form" onSubmit={handleFormSubmit}>
          <Typography id="modal-modal-title" variant="h6" component="div" sx={{textAlign:'center'}}>
            Add Student
          </Typography>
           <CardContent>
                <Grid container spacing={2} sx={{ mt: 2 }}>
        <Grid item xs={6}>
          <TextField fullWidth type="text" value={formData.name} name="name" label="Name" required={true} autoComplete='false' onChange={handleChange}/>
        </Grid>

        <Grid item xs={6}>
          <TextField fullWidth type="text" value={formData.lastName} name="lastName" label="Last Name" required={true} autoComplete='false' onChange={handleChange}/>
        </Grid>

        <Grid item xs={6}> 
          <TextField fullWidth type="text" label="Age" value={formData.age} name='age' required={true} autoComplete='false' onChange={handleChange}/>
        </Grid>

        <Grid item xs={6}>
          <TextField fullWidth type="text" label="City" value={formData.city} name='city' required={true} autoComplete='false' onChange={handleChange}/>
        </Grid>
         <Grid item xs={6}>
          <TextField fullWidth type="email" label="Email" value={formData.email} required={true} name='email' autoComplete='false' onChange={handleChange}/>
        </Grid>
         <Grid item xs={6}>
          <TextField fullWidth type="text" label="mobile" required={true} value={formData.mobile} name='mobile' autoComplete='false' onChange={handleChange}/>
        </Grid>
         <Grid item xs={6}>
          <TextField fullWidth 
          type="password" 
          label="Password" 
          required={true} 
          value={formData.password} 
          autoComplete='false' 
          name='password' 
          onChange={handleChange}
          error={!!errors.password}
          helperText={errors.password}
          />
        </Grid>
         <Grid item xs={6}>
          <TextField fullWidth type="password" label="ConfirmPassword" required={true} autoComplete='false' onChange={handleChange} name='confirmPassword'/>
        </Grid>
      </Grid>
           </CardContent>
           <CardActions sx={{
    display: "flex",
    justifyContent: "center",
    gap: 2, // spacing between buttons
  }}>
             <Grid container spacing={2}>
                  <Grid item xs={5} sm={4} md={3}>
                     <Button type='submit' color='primary' variant='contained' fullWidth>Ok</Button>
                  </Grid>
                  <Grid item xs={5} sm={4} md={3}>
                     <Button type='reset' color='primary' variant='contained' fullWidth>Cancel</Button>
                  </Grid>
             </Grid>
           </CardActions>
        </Box>
      </Modal>
    </>
  )
}

export default PersonPage
