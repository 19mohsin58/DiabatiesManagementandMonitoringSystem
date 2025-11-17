import { Box, Typography } from "@mui/material";
import React from "react";
import {  useNavigate } from "react-router-dom";
import { HashLink as Link } from 'react-router-hash-link';
// Assuming Logo is the white version of the DMMS logo
import Logo from '../Components/Assets/Blanco - Logo.png'
import { Instagram, LinkedIn, Phone, Email, Twitter } from "@mui/icons-material"; // Replaced irrelevant icons

function Footer({ screenHeight, screenSize }) {
    const navigate = useNavigate()

    // Updated DMMS Contact Info
    const DMMS_EMAIL = "info@ddms.com";
    const DMMS_PHONE_1 = "+92 302 972 1457";
    const DMMS_PHONE_2 = "+1 (555) 123 4567"; // Generic second support number

    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>


            <Box sx={{ width: '85%', padding: '2rem 1rem', borderRadius: '7px', background: 'linear-gradient(45deg, #4a9bf7, #2575fc)', borderRadius: '8px', margin: '0 auto', position: 'relative', overflow: "clip" }}>
                <Box sx={{ width: '200px', height: '200px', position: 'absolute', top: { xl: '-22%', lg: '-22%', md: '-22%', sm: '-12%', xs: '-12%' }, left: { xl: '-1.5%', lg: '-1.5%', md: '-1.5%', sm: '-1.5%', xs: '-1.5%' }, backgroundColor: '#001B58', borderRadius: '50%', opacity: '1', zIndex: 1 }}>
                </Box>

                <Box sx={{ width: '97%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', color: "#fff", margin: '0 auto', gap: '2rem' }}>
                    <Box sx={{ width: '100%', display: 'flex', flexDirection: screenSize > 900 ? 'row' : 'column', gap: screenSize < 900 && '1rem' }}>

                        {/* 1. DMMS Logo and Description */}
                        <Box sx={{ width: screenSize > 900 ? '30%' : '100%', display: 'flex', flexDirection: 'column', gap: '1rem', zIndex: 999 }}>
                            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'start', lineHeight: 1 }}>
                                <Link to={'/#'} smooth style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', marginBottom: '4px', justifyContent: 'center' }}>
                                    {/* Use white logo when scrolled, original when not */}

                                    <Typography sx={{ fontWeight: 'bold', color: '#ffffffff', fontSize: '1.5rem' }}>DMMS</Typography>
                                </Link>
                                <Typography
                                    variant="caption"
                                    sx={{ color: '#ffffffff', marginTop: '-10px', fontSize: '0.7rem', textAlign: 'center', fontStyle: 'italic', fontWeight: '600', }}
                                >
                                    Diabetes Management <br /> Monitoring System
                                </Typography>
                            </Box>
                            <Typography sx={{ color: '#fff', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>
                                DMMS is a web-based platform dedicated to providing robust monitoring, logging, and reporting tools for effective diabetes management.
                            </Typography>
                        </Box>

                        <Box sx={{ width: screenSize > 900 ? '70%' : '50%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>

                            {/* 2. Navigation Links (Updated Content) */}
                            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', gap: screenSize > 900 ? '3rem' : '1rem', justifyContent: screenSize > 900 ? 'flex-end' : 'flex-start', flexWrap: "wrap" }}>
                                <Link to={'/'} style={{ color: '#fff', textDecoration: 'none' }}>
                                    <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Home</Typography>
                                </Link>
                                <Link to={'#features'} style={{ color: '#fff', textDecoration: 'none' }}>
                                    <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Features</Typography>
                                </Link>
                                <Link to={'#aboutus'} style={{ color: '#fff', textDecoration: 'none' }}>
                                    <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>About Us</Typography>
                                </Link>
                                <Link to={'/ContactUs'} style={{ color: '#fff', textDecoration: 'none', }}>
                                    <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Contact</Typography>
                                </Link>
                            </Box>

                            {/* 3. Contact Info (Updated Content) */}
                            <Box sx={{ width: screenSize > 900 ? '100%' : '190%', display: 'flex', flexDirection: 'column', gap: '.5rem', alignItems: screenSize > 900 && 'flex-end', marginTop: screenSize < 900 && '1rem' }}>

                                <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>
                                    Email Support: <a href={`mailto:${DMMS_EMAIL}`} style={{ color: '#fff', textDecoration: 'none', fontWeight: '600' }}>{DMMS_EMAIL}</a>
                                </Typography>

                                <Box sx={{ display: "flex", flexDirection: 'row', gap: '2rem' }}>
                                    <Typography sx={{ color: '#fff', }}>{DMMS_PHONE_1}</Typography>
                                    <Typography sx={{ color: '#fff', }}>{DMMS_PHONE_2}</Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Box>

                    {/* 4. Legal Links */}
                    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', gap: screenSize > 900 ? '3rem' : '1rem', flexWrap: 'wrap' }}>
                        <Link to={'/Conditions'} style={{ color: '#fff', textDecoration: 'none' }}>
                            <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Terms & Conditions</Typography>
                        </Link>
                        <Link to={'/PrivacyPolicies'} style={{ color: '#fff', textDecoration: 'none' }}>
                            <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Privacy Policy</Typography>
                        </Link>
                        <Link to={'/CookiePolicy'} style={{ color: '#fff', textDecoration: 'none' }}>
                            <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Cookies Policy</Typography>
                        </Link>
                        <Link to={'/FAQs'} style={{ color: '#fff', textDecoration: 'none', }}>
                            <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>FAQs</Typography>
                        </Link>
                    </Box>

                    {/* 5. Copyright and Social Icons */}
                    <Box sx={{ width: '100%', display: 'flex', flexDirection: screenSize > 900 ? 'row' : 'column-reverse', justifyContent: 'space-between', alignItems: screenSize > 900 && 'center', gap: screenSize < 900 && '1rem' }}>

                        {/* Copyright (Updated Content) */}
                        <Typography sx={{ fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>
                            @ 2025 All rights reserved by <a href={`mailto:${DMMS_EMAIL}`} style={{ color: '#fff', textDecoration: 'none', fontWeight: '600' }}>DMMS</a>
                        </Typography>

                        {/* Social Icons (Icons changed to standard ones, keeping styling) */}
                        <Box sx={{ display: 'flex', flexDirection: 'row', gap: '2rem', }}>
                            <Box sx={{ height: '40px', width: '40px', background: '#fff', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <Instagram sx={{ width: '0.7em', color: '#000' }} />
                            </Box>

                            <Box sx={{ height: '40px', width: '40px', background: '#fff', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <LinkedIn sx={{ width: '0.7em', color: '#000' }} />
                            </Box>

                            <Box sx={{ height: '40px', width: '40px', background: '#fff', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <Twitter sx={{ width: '0.7em', color: '#000' }} /> {/* Replaced Audiotrack */}
                            </Box>

                            <Box sx={{ height: '40px', width: '40px', background: '#fff', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                <Phone sx={{ width: '0.7em', color: '#000' }} /> {/* Replaced SportsSoccer */}
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}

export default Footer