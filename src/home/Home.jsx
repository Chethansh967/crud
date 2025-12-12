import React, { useEffect, useState } from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { useNavigate } from 'react-router-dom';
import StudentList from './StudentList';
import Progress from './Progress';
import Sidebar from './Sidebar';


function Home() {
const navigate = useNavigate();
const drawerWidth = 240;

    const handlePersonPage=()=>{
        navigate("/person");
    }

  return (
     <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>

    
      <AppBar position="fixed" sx={{ backgroundColor: "#5e7061ff" }}>
        <Toolbar>
          <IconButton size="large" edge="start" color="inherit" sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              color: "white",
              fontSize: 35,
              fontFamily: "cursive",
            }}
          >
            ARFinance
          </Typography>

          <Button sx={{ color: "white" }} onClick={() => navigate("/person")}>
            Add
          </Button>
        </Toolbar>
      </AppBar>
      <Toolbar />
      <Box sx={{ display: "flex", flexGrow: 1 }}>
        <Sidebar drawerWidth={drawerWidth} />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            overflow: "auto",
          }}
        >
          <StudentList />
        </Box>
      </Box>

    </Box>
  )
}

export default Home
