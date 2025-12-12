import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CircularProgress from '@mui/material/CircularProgress'
import React from 'react'

function Progress({props}) {
  return (
    <div>
      <Box sx={{display:'flex',height:1500,justifyContent:'center'}}>
       <CircularProgress/>
      </Box>
    </div>
  )
}

export default Progress
