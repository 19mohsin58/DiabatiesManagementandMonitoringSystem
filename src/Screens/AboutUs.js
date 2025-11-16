import { Box, Typography } from "@mui/material";
import React from "react";

function AboutUs({ screenHeight }) {
    // Content array updated for DMMS project
    const array = [
        {
            title:'Patient Empowerment',
            desc:'Our mission is to give diabetic patients the tools and confidence to take active control of their daily health and decision-making.'
        },
        {
            title:'Data Security and Trust',
            desc:'Your sensitive health data is our top priority. DMMS ensures security and reliability in all log storage and transmission to your healthcare provider.'
        },
        {
            title:'Actionable Health Insights',
            desc:'We transform raw glucose and meal data into clear reports and visual trends, enabling doctors and patients to make informed adjustments instantly.'
        },
        {
            title:'Designed for Simplicity',
            desc:'We focus on a seamless user experience, making logging readings and setting reminders simple, fast, and accessible for everyone.'
        },
    ]
    return (
        <Box id="aboutus" sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', paddingTop: '5rem' }}>
            {/* Decorative Element */}
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: {xl:'5%', lg:'5%', md:'-7%', sm:'0%', xs:'0%'}, left: {xl:'6%', lg:'6%', md:'6%', sm:'3%', xs:'3%'}, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', alignItems: 'center', gap: '1.5rem' }}>
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Title Updated */}
                    <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bold' }}>Our Vision</Typography>

                    {/* Description Paragraphs Updated */}
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>The Diabetes Management and Monitoring System (DMMS) was developed to bridge the gap between complex diabetes care and accessible digital technology. Our aim is to provide diabetic patients with a centralized, reliable tool for tracking their vital health metrics: blood glucose levels, dietary intake, and medication schedules.</Typography>
                    
                <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>We recognize that traditional manual logging is often error-prone and time-consuming DMMS replaces outdated methods with an intelligent, web-based platform that offers automated alerts, detailed reports, and personalized recommendations, making diabetes management simple and effective.</Typography>
                    
                   <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Our commitment is to facilitate continuous patient monitoring and improve the communication loop between patients and their healthcare providers, ensuring better long-term health outcomes.</Typography>
                </Box>

                {/* Feature Cards (Content Updated) */}
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap',justifyContent:'space-between', marginTop:'1rem', cursor:'pointer' }}>
                    {
                        array.map((item, index) => {
                            return (
                                <Box key={index} sx={{ width: {xl:'20%',lg:'20%', md:'40%', sm:'40%', xs:'100%'}, display: 'flex', flexDirection: 'column', gap: '0.7rem', padding: '1rem 1rem', border: index === 1 ?  '2px solid #0065D7' : '1px solid #dbdbdb', background: index === 1 ?  '#e8f1fa' : '#fbfbfb', borderRadius: '8px', marginTop:'1rem' }}>
                                    
                                    {/* Placeholder Icon (Keep styling) */}
                                    <Box sx={{ width: '60px', height: '60px', backgroundColor: '#858585', borderRadius: '50%', opacity: '0.25', }} />
                                    
                                    {/* Title */}
                                    <Typography sx={{ color: index === 1 ?  '#0065D7' :'#001B58', fontSize: { xl: '19px', lg: '18.5px', md: '19px', sm: '19px', xs: '19px' }, fontWeight: '550' }}>{item.title}</Typography>
                                    
                                    {/* Description */}
                                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '13px', md: '13.5px', sm: '14px', xs: '14px' }, textAlign: 'inherit' }}>{item.desc}.</Typography>
                                </Box>
                            )
                        })
                    }
                </Box>

            </Box>

        </Box>
    )
}

export default AboutUs