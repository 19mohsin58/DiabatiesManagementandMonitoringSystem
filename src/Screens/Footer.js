import { Box, TextField, Typography } from "@mui/material";
import React from "react";
import Contact from '../Components/Assets/Contact.png'
import { Link, useNavigate } from "react-router-dom";
import Logo from '../Components/Assets/Blanco - Logo.png'
import { Audiotrack, Instagram, LinkedIn, SportsSoccer } from "@mui/icons-material";

function Footer({ screenHeight, screenSize }) {
    const navigate = useNavigate()
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>


            <Box sx={{ width: '85%', padding: '2rem 1rem', borderRadius: '7px', background: 'linear-gradient(45deg, #4a9bf7, #2575fc)', borderRadius: '8px', margin: '0 auto', position: 'relative', overflow: "clip" }}>
                <Box sx={{ width: '200px', height: '200px', position: 'absolute', top: { xl: '-22%', lg: '-22%', md: '-22%', sm: '-12%', xs: '-12%' }, left: { xl: '-1.5%', lg: '-1.5%', md: '-1.5%', sm: '-1.5%', xs: '-1.5%' }, backgroundColor: '#001B58', borderRadius: '50%', opacity: '1', zIndex: 1 }}>
                </Box>


                <Box sx={{ width: '97%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: "#fff", margin: '0 auto', gap: '2rem' }}>
                    <Box sx={{ width: '100%', display: 'flex', flexDirection:screenSize > 900 ? 'row' : 'column', gap:screenSize < 900 && '1rem'}}>
                        <Box sx={{ width: screenSize > 900 ? '30%' : '100%', display: 'flex', flexDirection: 'column', gap: '1rem', zIndex: 999 }}>
                            <img src={Logo} height={40} width={140} />
                            <Typography sx={{ color: '#fff', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>
                        </Box>
                        <Box sx={{ width:  screenSize > 900 ? '70%' : '50%' , display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', gap: screenSize > 900 ? '3rem' : '1rem', justifyContent: screenSize > 900 ? 'flex-end' : 'flex-start',flexWrap:"wrap" }}>
                                <Link to={'/'} style={{ color: '#fff', textDecoration: 'none' }}>
                                    <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Inicio</Typography>
                                </Link>
                                <Link to={'/WhoWeAre'} style={{ color: '#fff', textDecoration: 'none' }}>
                                    <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Sobre Nosotros</Typography>
                                </Link>
                                <Link to={'/ContactUs'} style={{ color: '#fff', textDecoration: 'none' }}>
                                    <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>¿Cómo cambiar?</Typography>
                                </Link>
                                <Link to={'/AboutUs'} style={{ color: '#fff', textDecoration: 'none', }}>
                                    <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Servicios</Typography>
                                </Link>
                            </Box>

                            <Box sx={{ width:screenSize > 900 ? '100%' : '190%', display: 'flex', flexDirection: 'column', gap: '.5rem', alignItems:screenSize > 900 && 'flex-end', marginTop:screenSize < 900 && '1rem' }}>

                                <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Contactanos <a href="mailto:info@cococambios.eu" style={{ color: '#fff', textDecoration: 'none', fontWeight: '600' }}>info@cococambios.eu</a></Typography>

                                <Box sx={{ display: "flex", flexDirection: 'row', gap: '2rem' }}>
                                    <Typography sx={{ color: '#fff', }}>+34 610 53 41 99</Typography>
                                    <Typography sx={{ color: '#fff', }}>+1 (437) 422 1264</Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', gap: screenSize > 900 ? '3rem' :'1rem',flexWrap:'wrap' }}>
                        <Link to={'/Conditions'} style={{ color: '#fff', textDecoration: 'none' }}>
                            <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Legal Warning</Typography>
                        </Link>
                        <Link to={'/WhoWeAre'} style={{ color: '#fff', textDecoration: 'none' }}>
                            <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Cookies Policies</Typography>
                        </Link>
                        <Link to={'/PrivacyPolicies'} style={{ color: '#fff', textDecoration: 'none' }}>
                            <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Privacy Policy</Typography>
                        </Link>
                        <Link to={'/AboutUs'} style={{ color: '#fff', textDecoration: 'none', }}>
                            <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>FAQs</Typography>
                        </Link>
                    </Box>

                    <Box sx={{ width: '100%', display: 'flex', flexDirection:  screenSize > 900 ? 'row' : 'column-reverse', justifyContent: 'space-between', alignItems: screenSize > 900 && 'center', gap:screenSize < 900 &&'1rem' }}>
                        <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>@ 2024 All rights reserved by <a href="mailto:info@cococambios.eu" style={{ color: '#fff', textDecoration: 'none', fontWeight: '600' }}>cococambios.eu</a></Typography>

                        <Box sx={{ display: 'flex', flexDirection: 'row', gap: '2rem', }}>
                            <Box sx={{ height: '40px', width: '40px', background: '#fff', borderRadius: '50%', display:'flex', justifyContent:'center', alignItems:'center' }}>
                                <Instagram sx={{ width: '0.7em', color: '#000' }} />
                            </Box>

                            <Box sx={{ height: '40px', width: '40px', background: '#fff', borderRadius: '50%',display:'flex', justifyContent:'center', alignItems:'center'  }}>
                                <LinkedIn sx={{ width: '0.7em', color: '#000' }} />
                            </Box>

                            <Box sx={{ height: '40px', width: '40px', background: '#fff', borderRadius: '50%', display:'flex', justifyContent:'center', alignItems:'center'  }}>
                                <Audiotrack sx={{ width: '0.7em', color: '#000' }} />
                            </Box>

                            <Box sx={{ height: '40px', width: '40px', background: '#fff', borderRadius: '50%', display:'flex', justifyContent:'center', alignItems:'center'  }}>
                                <SportsSoccer sx={{ width: '0.7em', color: '#000' }} />
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}

export default Footer