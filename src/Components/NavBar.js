import { Box, Typography } from "@mui/material";
import React from "react";
import Logo from './Assets/azul.png'
import { Link } from "react-router-dom";
import { ArrowRightAltSharp, KeyboardArrowRight } from "@mui/icons-material";
export default function NavBar(){
return(
<Box style={{display:'flex', flexDirection:'row', justifyContent:'space-around', background:'transparent', position:'absolute', top:0, width:'100%', zIndex:9999, height:'100px', alignItems:'center'}}>
    <Box style={{width:'30%', display:'flex', justifyContent:'center'}}>
        <img src={Logo} height={50} width={180} />
    </Box>

    <Box style={{display:'flex', flexDirection:'row', justifyContent:'space-between', background:'transparent', width:'40%'}}>
    <Link to={'/'} style={{ color: '#000', textDecoration: 'none' }}>
            <Typography>Start</Typography>
        </Link>
        <Link to={'/WhoWeAre'} style={{ color: '#000', textDecoration: 'none' }}>
            <Typography>Who we are</Typography>
        </Link>
        <Link to={'/ContactUs'} style={{ color: '#000', textDecoration: 'none' }}>
            <Typography>Contact us</Typography>
        </Link>
        <Link to={'/AboutUs'} style={{ color: '#000', textDecoration: 'none', }}>
            <Typography>About us</Typography>
        </Link>

        <Link to={'/FAQs'} style={{  textDecoration: 'none',  }}>
            <Typography sx={{color:'#fff'}}>FAQs</Typography>
        </Link>
    </Box>

    <Box style={{display:'flex', flexDirection:'row', justifyContent:'center',alignItems:'center', gap:'20px', width:'30%'}}>
        <Link style={{textDecoration:'none'}} to={'/Signup'}>
            <button style={{padding:'15px 25px', background:'white', color:'#0065D7', borderRadius:'40px', border:'none', cursor:'pointer'}}>Open an Account</button>
        </Link>

        <Link style={{textDecoration:'none'}} to={'/Login'}>
            <button style={{padding:'15px 25px', background:'#001B58', color:'#fff', borderRadius:'40px', border:'none', cursor:'pointer',display:'flex', alignItems:'center',gap:'5px' }}><Typography sx={{fontSize:'14px'}}>Sign In</Typography> <KeyboardArrowRight sx={{width:'0.8em'}} /></button>
        </Link>
    </Box>
</Box>
)
}