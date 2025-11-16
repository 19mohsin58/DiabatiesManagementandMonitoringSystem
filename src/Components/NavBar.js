import { Box, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import Logo from './Assets/DMMS_Logo.png' 
import LogoWhite from './Assets/Blanco - Logo.png' // Assuming you have a white logo for dark background
import { useLocation } from "react-router-dom";
import { HashLink as Link } from 'react-router-hash-link';
import { CloseTwoTone, KeyboardArrowRight } from "@mui/icons-material";
import SegmentIcon from '@mui/icons-material/Segment';

export default function NavBar({ screenHeight }) {
    const [open, setOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false); // New state for scroll detection
    const location = useLocation();

    // Scroll detection logic
    useEffect(() => {
        const handleScroll = () => {
            const scrollThreshold = 500;
            if (window.scrollY > scrollThreshold) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { title: 'Home', path: '/#' },
        { title: 'Features', path: '/#features' },
        { title: 'About Us', path: '/#aboutus' }, // Ensure your component IDs match this format
        { title: 'FAQ', path: '/#faqs' },
        { title: 'Contact', path: '/contactus' }, // Keep this route path if it's a separate page
    ];
    
    // Determine if the current route is login/signup
    const isAuthRoute = location.pathname === '/Login' || location.pathname === '/Signup';
    
    // Determine the base text color based on scroll state
    const textColor = isScrolled ? '#fff' : '#001B58';
    // Determine the primary action color (often blue)
    const primaryColor = isScrolled ? '#4a9bf7' : '#0065D7'; 

    return (
        <>
            {/* Desktop Navigation (xl, lg, md) */}
            <Box 
                sx={{ 
                    display: { xs: 'none', sm: 'none', md: 'flex' }, 
                    flexDirection: 'row', 
                    justifyContent: 'center',
                    width: '100%', 
                    zIndex: 9999, 
                    height: '100px', 
                    alignItems: 'center',
                    
                    // --- DYNAMIC STYLING HERE ---
                    position: isScrolled ? 'fixed' : 'absolute',
                    top: 0,
                    background: isScrolled ? 'rgba(0, 0, 0, 0.7)' : 'transparent',
                    backdropFilter: isScrolled ? 'blur(5px)' : 'none',
                    transition: 'background 0.8s ease, backdrop-filter 0.4s ease',
                }}
            >
                {/* Content Wrapper for internal spacing and structure */}
                <Box 
                    sx={{
                        display: 'flex', flexDirection: 'row', justifyContent: 'space-between', 
                        width: '85%', maxWidth: '1400px', alignItems: 'center'
                    }}
                >
                    {/* 1. Logo/Title Section */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', lineHeight: 1 }}>
                        <Link to={'/#'} smooth style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', marginBottom: '4px', justifyContent:'center' }}>
                            {/* Use white logo when scrolled, original when not */}
                            <img src={Logo} alt="DMMS Logo" height={40} style={{ marginRight: '10px' }} />
                            <Typography sx={{ fontWeight: 'bold', color: textColor, fontSize: '1.5rem' }}>DMMS</Typography>
                        </Link>
                        <Typography 
                            variant="caption" 
                            sx={{ color: textColor, marginTop: '-10px', fontSize: '0.7rem', textAlign:'center' }}
                        >
                            Diabetes Management <br /> Monitoring System
                        </Typography>
                    </Box>

                    {/* 2. Navigation Links */}
                    <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-around', width: { xl: '40%', lg: '45%', md: '50%' }, gap: { xl: '40px', lg: '30px', md: '20px' } }}>
                        {navLinks.map((link) => (
                            // Use HashLink for smooth scrolling
                            <Link key={link.path} to={link.path} smooth style={{ textDecoration: 'none' }}> 
                                <Typography 
                                    sx={{ 
                                        color: location.pathname === link.path ? primaryColor : textColor, 
                                        fontWeight: location.pathname === link.path ? 'bold' : 'normal',
                                        '&:hover': { color: primaryColor }
                                    }}
                                >
                                    {link.title}
                                </Typography>
                            </Link>
                        ))}
                    </Box>

                    {/* 3. Action Buttons */}
                    <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: '15px', width: { xl: '25%', lg: '25%', md: '30%' } }}>
                        {/* Sign Up Button */}
                        <Link style={{ textDecoration: 'none' }} to={'/Signup'}>
                            <button 
                                style={{ 
                                    padding: '10px 20px', 
                                    background: isAuthRoute ? 'white' : primaryColor, 
                                    color: isAuthRoute ? primaryColor : '#fff', 
                                    borderRadius: '40px', 
                                    border: `1px solid ${primaryColor}`, 
                                    cursor: 'pointer', fontWeight: 'bold', whiteSpace: 'nowrap'
                                }}
                            >
                                Start Tracking
                            </button>
                        </Link>

                        {/* Sign In Button */}
                        <Link style={{ textDecoration: 'none' }} to={'/Login'}>
                            <button 
                                style={{ 
                                    padding: '9px 25px', 
                                    background: isScrolled ? '#fff' : '#001B58', 
                                    color: isScrolled ? '#001B58' : '#fff', 
                                    borderRadius: '40px', border: 'none', cursor: 'pointer', 
                                    display: 'flex', alignItems: 'center', gap: '5px', whiteSpace: 'nowrap'
                                }}
                            >
                                <Typography sx={{ fontSize: '14px', fontWeight: 'bold' }}>Sign In</Typography> 
                                <KeyboardArrowRight sx={{ width: '0.8em' }} />
                            </button>
                        </Link>
                    </Box>
                </Box>
            </Box>

            {/* Mobile Navigation (sm, xs) - Keep fixed position for mobile menu to work */}
            <Box sx={{ display: { xl: 'none', lg: 'none', md: 'none', sm: 'flex', xs: 'flex' }, justifyContent: 'space-between', padding: '10px 20px', flexDirection: 'row', alignItems: 'center', width: '100%', position: 'fixed', zIndex: 9999, background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <Link to={'/#'} smooth style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                    <img src={Logo} alt="DMMS Logo" height={40} width={40} style={{ marginRight: '8px' }} />
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58' }}>DMMS</Typography>
                </Link>
                <SegmentIcon onClick={() => setOpen(true)} sx={{ fontSize: '2.5rem', cursor: 'pointer', color: '#001B58' }} />
            </Box>

            {/* Mobile Drawer/Menu */}
            {open && (
                <Box sx={{ display: { xl: 'none', lg: 'none', md: 'none', sm: 'flex', xs: 'flex' }, flexDirection: 'column', position: 'fixed', alignItems:'center', top: 0, right: 0, width: '70%', height: screenHeight, background: '#fff', zIndex: 99999999, boxShadow: '-4px 0px 10px rgba(0,0,0,0.2)', padding: '20px' }}>
                    <CloseTwoTone sx={{position:'absolute', top:'1rem', left:'1rem', cursor: 'pointer'}} onClick={() => setOpen(false)}/>
                    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap:'1.5rem', marginTop: '60px' }}>
                        {navLinks.map((link) => (
                            <Link key={link.path} to={link.path} smooth onClick={() => setOpen(false)} style={{ textDecoration: 'none' }}>
                                <Typography sx={{ color: '#000', fontWeight: 'medium' }}>{link.title}</Typography>
                            </Link>
                        ))}
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '40px', width: '100%' }}>
                        <Link style={{ textDecoration: 'none' }} to={'/Signup'} onClick={() => setOpen(false)}>
                            <button style={{ padding: '12px 30px', background: '#0065D7', color: '#fff', borderRadius: '40px', border: 'none', cursor: 'pointer', fontWeight: 'bold', width: '100%' }}>Start Tracking</button>
                        </Link>
                        <Link style={{ textDecoration: 'none' }} to={'/Login'} onClick={() => setOpen(false)}>
                            <button style={{ padding: '12px 30px', background: '#001B58', color: '#fff', borderRadius: '40px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', width: '100%' }}>
                                <Typography sx={{ fontSize: '14px', fontWeight: 'bold' }}>Sign In</Typography> 
                                <KeyboardArrowRight sx={{ width: '0.8em' }} />
                            </button>
                        </Link>
                    </Box>
                </Box>
            )}
        </>
    );
}