import { Box, Button, Grid, Typography } from "@mui/material";
import React from "react";
// Placeholder component, can be replaced or removed
// import Inprogress from "../Components/Inprogress"; 

// Replace flags with relevant health/medical icons or placeholder images
// Using general icons for visual interest instead of flags
import { Favorite, Notifications, TrendingUp } from "@mui/icons-material"; 
import glucose from '../Components/Assets/glucose_icon.png'; // Placeholder image for glucose
import meal from '../Components/Assets/meal_icon.png';       // Placeholder image for meal log
import report from '../Components/Assets/report_icon.png';   // Placeholder image for report
import { KeyboardArrowRight, CheckCircleOutline } from "@mui/icons-material";
import sunShine from '../Components/Assets/sunlight.png' // Keep stylistic elements
import stars from '../Components/Assets/stars.svg' // Keep stylistic elements
import { useNavigate } from "react-router-dom";
// New name for the health-themed landing image
import healthLanding from '../Components/Assets/health-monitoring-app.png'; 

function Home({ screenHeight, screenSize }) {
    const navigate = useNavigate()
    
    // Icons to replace the flags array
    const featureIcons = [glucose, meal, report, glucose, meal]; 

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'column', md: 'row' },
                justifyContent: 'space-between',
                alignItems: 'center',
                // Keep colors or update to a medical/calm palette
                bgcolor: screenSize > 900 ? '#f7f9fc' : '#F9F7F3', 
                position: 'relative',
                width: '100%',
                overflow: 'hidden',
                marginTop: screenSize > 900 ? '0' : '2.5rem',
                gap: screenSize > 900 ? '0' : '1rem'
            }}
        >
            {/* Left Side Content */}
            <img src={sunShine} style={{ width: '250px', height: '250px', position: 'absolute', top: screenSize > 900 ? '10%' : '1%', left: screenSize > 900 ? '4%' : '1%', opacity: '0.3', zIndex: 999 }} alt="Sunshine background graphic" />
            <img src={stars} style={{ width: '50px', height: '50px', position: 'absolute', top: screenSize > 900 ? '18%' : '0%', left: screenSize > 900 ? '53%' : '80%', zIndex: 999 }} alt="Stars graphic" />
            <Box sx={{ width: '150px', height: '150px', position: 'absolute', top: screenSize > 900 ? '65%' : screenSize > 460 ? '20%' : '30%', right: screenSize > 900 ? '50%' : '10%', backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.03', zIndex: 999 }}>
            </Box>
            <Box sx={{ position: screenSize > 900 ? 'absolute' : 'none', background: 'transparent', top: "20%", left: '7.5%', width: screenSize > 900 ? '45%' : '90%', display: 'flex', flexDirection: 'column', gap: '15px', zIndex: 9999, backgroundColor: 'none', }}>
                
                {/* Icons (replacing Flags) */}
                <Box sx={{ display: 'flex', flexDirection: 'row', gap: '.5rem', alignItems: 'center' }}>
                    {
                        // Use feature icons
                        featureIcons.map((v, i) => {
                            return (
                                <img key={i} src={v} height={28} width={28} alt="Health feature icon" />
                            )
                        })
                    }
                </Box>

                {/* Title: Changed from currency to DMMS project title */}
                <Typography variant="h3" gutterBottom sx={{ fontWeight: '700', color: '#001B58' }}>
                    Diabetes Management & Monitoring System (DMMS)
                </Typography>

                {/* Features: Changed from financial benefits to health features */}
                <Box sx={{ display: 'flex', gap: { xl: 2, lg: 2, md: 2, sm: 2, xs: 1.4 }, alignItems: 'center', color: '#0065D7' }}>
                    {/* Feature 1: Blood Sugar Tracking */}
                    <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', fontSize: { xl: '1rem', lg: '1rem', sm: '1rem', xs: '0.6rem' } }}>
                        <TrendingUp sx={{ width: { xl: '0.8em', lg: '0.8rem', md: '0.8rem', sm: '0.8rem', xs: '0.799rem' }, marginRight: '3px' }} /> Track Sugar Levels [cite: 48]
                    </Typography>
                    {/* Feature 2: Meal Logging */}
                    <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', fontSize: { xl: '1rem', lg: '1rem', sm: '1rem', xs: '0.6rem' } }}>
                        <Favorite sx={{ width: { xl: '0.8em', lg: '0.8rem', md: '0.8rem', sm: '0.8rem', xs: '0.799rem' }, marginRight: '3px' }} /> Nutrition Tracker [cite: 49]
                    </Typography>
                    {/* Feature 3: Medication Reminders */}
                    <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', fontSize: { xl: '1rem', lg: '1rem', md: '1rem', sm: '1rem', xs: '0.6rem' } }}>
                        <Notifications sx={{ width: { xl: '0.8em', lg: '0.8rem', md: '0.8rem', sm: '0.8rem', xs: '0.799rem' }, marginRight: '3px' }} /> Medicine Alerts [cite: 50]
                    </Typography>
                </Box>

                {/* Description: Changed from financial focus to health management aim */}
                <Typography variant="body2" color="#001B58" gutterBottom>
                    The essential web-based platform to help patients track their daily sugar levels, meals, and medications for better health management.
                </Typography>

                {/* Buttons: Change text to be action-oriented for health tracking */}
                <Box sx={{ display: 'flex', gap: 2, marginTop: '.5rem' }}>
                    <button
                        // This button should navigate to the Registration/Signup page
                        onClick={() => navigate('/signup')} 
                        style={{
                            width: '170px',
                            borderRadius: '25px',
                            background: '#0065D7',
                            color: '#fff',
                            outline: 'none',
                            border: 'none',
                            padding: '10px 0px',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}>
                        Start Tracking Now
                    </button>
                    <button style={{
                        // This button can navigate to a "How It Works" or "Features" page
                        background: 'none',
                        color: '#001B58',
                        outline: 'none',
                        border: 'none',
                        padding: '10px 0px',
                        fontWeight: 'bold',
                        cursor: 'pointer', alignItems: 'center', display: 'flex'
                    }}>View Features <KeyboardArrowRight sx={{ width: '0.8em' }} /></button>
                </Box>

                {/* Stats: Changed from financial stats to relevant health/user metrics */}
                <Grid container spacing={screenSize < 600 ? 1 : 2} sx={{ marginTop: '.8rem' }}>
                    <Grid item xs={4} sx={{ borderRight: '1.5px solid #c9c9c9' }}>
                        <Typography sx={{ fontSize: { xl: '15px', lg: '15px', md: '15px', sm: '15px', xs: '11px' }, color: '#001B58' }}>Patients Monitored</Typography>
                        <Typography sx={{ fontSize: { xl: '18px', lg: '18px', md: '18px', sm: '18px', xs: '13px' }, color: '#0065D7', fontWeight: '700' }}>500+</Typography>
                    </Grid>
                    <Grid item xs={4} sx={{ borderRight: '1.5px solid #c9c9c9' }}>
                        <Typography sx={{ fontSize: { xl: '15px', lg: '15px', md: '15px', sm: '15px', xs: '11px' }, color: '#001B58' }}>Data Points Logged</Typography>
                        <Typography sx={{ fontSize: { xl: '18px', lg: '18px', md: '18px', sm: '18px', xs: '13px' }, color: '#0065D7', fontWeight: '700' }}>10K+</Typography>
                    </Grid>
                    <Grid item xs={4}>
                        <Typography sx={{ fontSize: { xl: '15px', lg: '15px', md: '15px', sm: '15px', xs: '11px' }, color: '#001B58' }}>Health Reports</Typography>
                        <Typography sx={{ fontSize: { xl: '18px', lg: '18px', md: '18px', sm: '18px', xs: '13px' }, color: '#0065D7', fontWeight: '700' }}>1200+</Typography>
                    </Grid>
                </Grid>
            </Box>
            {screenSize > 900 ?
                <Box sx={{ flex: 1, position: 'absolute', left: '-17%', top: '-70%', width: '90%', background: '#fff', borderRadius: '50%', height: screenHeight + screenHeight + 100, zIndex: 99 }}>

                </Box>
                :
                null
            }

            {/* Right Side Image: Ensure 'healthLanding' is a relevant medical/tracking image */}
            <Box sx={{ flex: 1, textAlign: screenSize > 900 ? 'right' : 'center', width: '100%', }}>
                <Box sx={{
                    width: '100%', background: '#0e58cf', height: screenSize > 900 ? '130px' : '80px', borderStartEndRadius: '100%', position: 'absolute', bottom: '0px'
                }}>
                </Box>
                <img
                    src={healthLanding} // Use the new image
                    alt="Image of a diabetes monitoring app on a mobile device"
                    style={{ width: screenSize > 900 ? '33%' : '100%', height: 'auto', }}
                />
            </Box>
        </Box>
    );
}

export default Home