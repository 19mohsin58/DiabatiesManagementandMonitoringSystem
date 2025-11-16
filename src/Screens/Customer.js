import { Autocomplete, Box, Button, Container, Grid, InputAdornment, TextField, Typography } from "@mui/material";
import React, { useRef, useState } from "react";
import { ArrowDownwardOutlined, ArrowLeftOutlined, ArrowRight, East, KeyboardArrowDownOutlined, Mail, NotificationAdd, Notifications, Person, ReportOutlined, SyncAltRounded, West } from "@mui/icons-material";
import Avatar from '@mui/material/Avatar';
import Cards from "../Components/Cards";


const carouselData = [
    {
        name: "Aisha R.",
        title: "Patient (Type 2)",
        image: "https://i.pravatar.cc/300?img=4", // Placeholder image for Patient
        role: "DMMS User (Patient)",
        testimonial: "DMMS simplifies my daily routine completely. The customized alerts ensure I never miss a glucose check or a dose of medication. It's truly changed how I approach my health management.",
        weeksAgo: "3 weeks ago",
        rating: 5,
    },
    {
        name: "Dr. Zeeshan K.",
        title: "Consultant Physician",
        image: "https://i.pravatar.cc/300?img=6", // Placeholder image for Doctor
        role: "DMMS User (Doctor)",
        testimonial: "As a physician, the patient data visualization in DMMS is invaluable. I can instantly spot dangerous trends and tailor treatment plans accurately, leading to better outcomes for my diabetic patients.",
        weeksAgo: "11 weeks ago",
        rating: 5,
    },
    {
        name: "Farhan H.",
        title: "New T1 Patient",
        image: "https://i.pravatar.cc/300?img=8", // Placeholder image for Patient
        role: "DMMS User (Patient)",
        testimonial: "The integrated nutrition tracker helped me understand my carbohydrate limits right after my diagnosis. It’s an essential, easy-to-use tool for new and long-term diabetic patients alike.",
        weeksAgo: "3 weeks ago",
        rating: 5,
    },
    {
        name: "Sarah L.",
        title: "Caregiver",
        image: "https://i.pravatar.cc/300?img=7", // Placeholder image for Caregiver
        role: "DMMS User (Caregiver)",
        testimonial: "I manage my mother's health remotely. DMMS provides peace of mind, allowing me to monitor her readings and medication adherence from afar. Highly recommended for caregivers.",
        weeksAgo: "3 weeks ago",
        rating: 5,
    },
    {
        name: "Jordan K.",
        title: "Clinician",
        image: "https://i.pravatar.cc/300?img=1", // Placeholder image for Clinician
        role: "DMMS User (Doctor)",
        testimonial: "The system provides reliable and accurate data logging, which is far superior to traditional manual logs. This data quality speeds up decision-making for complex cases.",
        weeksAgo: "3 weeks ago",
        rating: 5,
    },
];

function Testimonials({ screenSize }) {


    const scrollRef = useRef()

    const handleScroll = () => {
        // Access the scroll position of the parent Box
        scrollRef.current.scrollLeft += 320;
      };
    
      const handleScrollRight = () => {
        // Access the scroll position of the parent Box
        const currentScrollPosition = scrollRef.current.scrollLeft;
        const newScrollPosition = currentScrollPosition - 310;
        scrollRef.current.scrollLeft = newScrollPosition;
      };
      
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            {/* Decorative Element */}
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top:{xl:'-7%', lg:'-7%', md:'-7%', sm:'0%', xs:'0%'}, left: {xl:'6%', lg:'6%', md:'6%', sm:'3%', xs:'3%'}, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', alignItems: 'center', gap: '1.5rem' }}>
                
                {/* Title and Description (Content Changed) */}
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
                    <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bold' }}>Success <span style={{ color: '#0065D7', fontSize: '30px', }}>Stories</span></Typography>

                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Hear from patients and healthcare professionals about how DMMS is improving their health management and clinical decisions.</Typography>

                </Box>

                {/* Carousel Box (Structure Maintained) */}
                <Box ref={scrollRef} sx={{
                    display: "flex", flexDirection: "row", gap: '1rem', width: '100%', overflow: 'auto', scrollbarWidth: 'none', // Hide scrollbar for Firefox
                    scrollBehavior: 'smooth',
                    '-ms-overflow-style': 'none', // Hide scrollbar for IE and Edge
                    '&::-webkit-scrollbar': {
                        width: '0.5em',
                        height: '0.5em',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        backgroundColor: 'transparent',
                    },
                    marginTop:'2rem'
                }}>
                    {
                        carouselData.map((item, i) => {
                            return (
                                <Box key={i} sx={{ flexShrink: 0, minWidth: { xs: '90%', sm: '45%', md: '30%', lg: '23%' } }}>
                                    {/* Assumes Cards component handles internal styling for content display */}
                                    <Cards currentItem={item} index={i} /> 
                                </Box>
                            )
                        })
                    }
                </Box>

                {/* Scroll Navigation Buttons (Structure Maintained) */}
                <Box sx={{ width: '89%', display: 'flex', justifyContent: {xl:'flex-end', lg:'flex-end', md:'flex-end', sm:'flex-end', xs:'center'}, gap: '1rem' }}>
                    <button onClick={handleScrollRight} style={{ padding: '10px 16px', background: "#fff", border: '.5px solid gray', borderRadius: '50%', cursor: 'pointer' }}><West sx={{ color: "#0065D7", width: '0.7em' }} /></button>
                    <button onClick={handleScroll} style={{ padding: '10px 16px', background: "#0065D7", border: 'none', borderRadius: '50%', cursor: 'pointer' }}><East sx={{ color: "#fff", width: '0.7em' }} /></button>
                </Box>
            </Box>

        </Box>
    )
}

export default Testimonials;