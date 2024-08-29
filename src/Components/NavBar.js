import { Box, Typography } from "@mui/material";
import React, { useState } from "react";
import Logo from './Assets/azul.png'
import { Link, useLocation } from "react-router-dom";
import { ArrowRightAltSharp, CloseTwoTone, CropSharp, CropSquareSharp, KeyboardArrowRight } from "@mui/icons-material";

import SegmentIcon from '@mui/icons-material/Segment';
export default function NavBar({ screenHeight }) {
    const [open, setOpen] = useState(false)
    const location = useLocation();
    console.log(location.pathname, '====')

    return (
        <>
            <Box sx={{ display: { xl: 'flex', lg: 'flex', md: 'flex', sm: 'none', xs: 'none' }, flexDirection: 'row', justifyContent: 'space-around', background: 'transparent', position: 'absolute', top: 0, width: '100%', zIndex: 9999, height: '100px', alignItems: 'center' }}>
                <Box sx={{ width: { xl: '15%', lg: '17%', md: '26%', }, display: 'flex', justifyContent: 'center', background:"transparent" }}>
                    <img src={Logo} height={40} width={140} />
                </Box>

                <Box sx={{ display: { xl: 'flex', lg: 'flex', md: 'flex', sm: 'none' }, flexDirection: 'row', justifyContent: 'space-between', background: 'transparent', width: { xl: '45%', lg: '50%', md: '43.5%' ,} }}>
                    <Link to={'/'} style={{ color: '#000', textDecoration: 'none' }}>
                        <Typography>Inicio</Typography>
                    </Link>
                    <Link to={'/WhoWeAre'} style={{ color: '#000', textDecoration: 'none' }}>
                        <Typography>¿Quiénes Somos?</Typography>
                    </Link>
                    <Link to={'/ContactUs'} style={{ color: '#000', textDecoration: 'none' }}>
                        <Typography>Contáctanos</Typography>
                    </Link>
                    <Link to={'/AboutUs'} style={{ color: '#000', textDecoration: 'none', }}>
                        <Typography>About us</Typography>
                    </Link>

                    <Link to={'/FAQs'} style={{ textDecoration: 'none', }}>
                        <Typography sx={{  color: location.pathname === '/Login' || location.pathname === '/Signup' ?  '#fff' : '#000'  }}>Preguntas Frecuentes</Typography>
                    </Link>
                </Box>

                <Box style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: '20px', width: { xl: '30%', lg: '30%', md: '35%' } }}>
                    <Link style={{ textDecoration: 'none' }} to={'/Signup'}>
                        <button style={{ padding: '15px 25px', background: location.pathname === '/Login' || location.pathname === '/Signup' ?  'white' : '#0065D7', color: location.pathname === '/Login' || location.pathname === '/Signup' ?  '#0065D7' : '#fff', borderRadius: '40px', border: 'none', cursor: 'pointer' }}>Open an Account</button>
                    </Link>

                    <Link style={{ textDecoration: 'none' }} to={'/Login'}>
                        <button style={{ padding: '9px 25px', background: '#001B58', color: '#fff', borderRadius: '40px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}><Typography sx={{ fontSize: '14px' }}>Sign In</Typography> <KeyboardArrowRight sx={{ width: '0.8em' }} /></button>
                    </Link>
                </Box>
            </Box>

            <Box sx={{ display: { xl: 'none', lg: 'none', md: 'none', sm: 'flex', xs: 'flex' }, justifyContent: 'space-between', padding: '10px 20px', flexDirection: 'row' }}>
                <Box sx={{ width: { sm: '40%', xs: '41%' }, display: 'flex', justifyContent: { sm: 'center', xs: 'center' } }}>
                    <img src={Logo} height={40} width={140} />
                </Box>

                <Box>
                    <SegmentIcon onClick={() => {
                        setOpen(true)
                    }} sx={{ fontSize: '2.5rem', cursor: 'pointer' }} />
                </Box>
            </Box>
            {
                open &&
                <Box sx={{ display: { xl: 'none', lg: 'none', md: 'none', sm: 'flex', xs: 'flex' }, flexDirection: 'column', position: 'absolute', alignItems:'center', justifyContent:"center",top: 0, right: 0, width: '50%', height: screenHeight, background: '#fff', zIndex: 99999999, boxShadow: '0px 0px 5px 0px rgba(0,0,0,0.3)' }}>
                    <CloseTwoTone sx={{position:'absolute', top:'1rem', left:'1rem'}} onClick={() => {
                        setOpen(false)
                    }}/>
                    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', background: 'transparent', gap:'1rem',  }}>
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

                        <Link to={'/FAQs'} style={{ textDecoration: 'none', }}>
                            <Typography sx={{ color: location.pathname === '/Login' || location.pathname === '/Signup' ?  '#fff' : '#000' }}>FAQs</Typography>
                        </Link>
                    </Box>
                    <Box style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px', width: { xl: '30%', lg: '30%', md: '35%' } }}>
                        <Link style={{ textDecoration: 'none' }} to={'/Signup'}>
                            <button style={{ padding: '15px 25px', background: location.pathname === '/Login' || location.pathname === '/Signup' ?  'white' : '#0065D7', color: location.pathname === '/Login' || location.pathname === '/Signup' ?  '#0065D7' : '#fff', borderRadius: '40px', border: 'none', cursor: 'pointer' }}>Open an Account</button>
                        </Link>

                        <Link style={{ textDecoration: 'none' }} to={'/Login'}>
                            <button style={{ padding: '9px 25px', background: '#001B58', color: '#fff', borderRadius: '40px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}><Typography sx={{ fontSize: '14px' }}>Sign In</Typography> <KeyboardArrowRight sx={{ width: '0.8em' }} /></button>
                        </Link>
                    </Box>

                </Box>
            }
        </>
    )
}