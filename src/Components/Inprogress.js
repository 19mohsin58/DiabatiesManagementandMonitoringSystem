import { Box, Typography } from "@mui/material";
import React from "react";
import inprogress from './Assets/inprogress.png'

function Inprogress({screenHeight}){
    return(
        <Box sx={{height:screenHeight, width:'100%', display:'flex', flexDirection:'column', gap:'20px', justifyContent:'center', alignItems:'center'}}>
            <img src={inprogress} style={{width:'450px', height:'300px'}}/>
            <Typography sx={{color:'#0065D7', fontSize:'1.5vw'}}>🚧 This web page is currently in development. Some features may not work as expected. 🚧</Typography>
        </Box>
    )
}

export default Inprogress