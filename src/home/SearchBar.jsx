import Autocomplete from '@mui/material/Autocomplete'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField'
import React from 'react'

function SearchBar() {
  return (
    <>
   <Box sx={{display:'flex', ml: { sm: "241px" }}}>
   <Paper elevation={3} sx={{width:'100%',borderRadius:0}}>
    <h1>Email</h1>
       <Autocomplete
        freeSolo
  disableClearable
  options={[]}
  sx={{ width: 250,alignContent:'center',pt:1,pl:20 }}
  renderInput={(params) => (
    <TextField {...params} label="Search" size='small'/>
  )}
  
       />
   </Paper>
  </Box>
  </>
  )
}

export default SearchBar
