import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import React, { useState } from 'react'
import EmailIcon from '@mui/icons-material/Email';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import ListItemText from '@mui/material/ListItemText';

function Sidebar({drawerWidth}) {
 const[open,setOpen]=useState(true)
const toggleDrawer=(isOpen)=>{
     setOpen(isOpen);
}

const DrawerList=(
    <Box>
       <List>
{
    ['Person','Starred','Send Email','Drafts'].map((text,index)=>(
        <>
        <ListItem key={index} disablePadding>
            <ListItemButton sx={{height:100}}>
                {/* <ListItemIcon>
                    {index%2===0?<IconButton/>:<EmailIcon/>}
                </ListItemIcon> */}
                <ListItemText primary={text} sx={{color:'white'}} primaryTypographyProps={{fontSize:20}}/>
            </ListItemButton>
         
        </ListItem>
           <Divider sx={{backgroundColor:''}}/>
        </>
    ))
}
       </List>
    </Box>
)
const menuitems=["Home","Person","Mail Operation"]

  return (
    <div>
        <Paper elevation={3} sx={{width:drawerWidth,backgroundColor:'#5e7061ff',color:'white',
                height:'100vh',
                mt:'64px',
                position:'fixed',
                left:0,
                top:0,
                borderRadius:0
        }}>
            <List>
                {menuitems.map((items,index)=>(
                  <React.Fragment key={index}>
                        <ListItem disablePadding>
                            <ListItemButton sx={{height:70}}>
                               <ListItemText primary={items} primaryTypographyProps={{fontSize:20}}/>
                            </ListItemButton>
                        </ListItem>
                  </React.Fragment>  
                ))}
            </List>
        </Paper>
    </div>
  )
}

export default Sidebar
