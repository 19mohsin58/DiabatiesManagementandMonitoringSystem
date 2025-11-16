import { Box, Typography } from "@mui/material";
import React, { useRef } from "react";
// Removed unused imports: Contact, Cards, useNavigate, insta1, insta2, insta3

// Placeholder URLs for health-related content
const healthContentData = [
    {
        url: "https://images.pexels.com/photos/5431535/pexels-photo-5431535.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // Healthy food plate
        alt: "Balanced meal for diabetes management"
    },
    {
        url: "https://images.pexels.com/photos/4021773/pexels-photo-4021773.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // Monitoring glucose level
        alt: "Patient checking blood glucose level"
    },
    {
        url: "https://images.pexels.com/photos/3771068/pexels-photo-3771068.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // Exercise/Active lifestyle
        alt: "Person exercising outdoors"
    },
    {
        url: "https://images.pexels.com/photos/4386476/pexels-photo-4386476.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // Doctor reviewing data
        alt: "Doctor reviewing patient data on tablet"
    },
    {
        url: "https://images.pexels.com/photos/3985160/pexels-photo-3985160.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", // Sleep/Rest
        alt: "Importance of sleep for health"
    },
];

function HealthContentFeed({ screenHeight, screenSize }) {
    // Removed useNavigate since navigation logic is commented out/removed
    const scrollRef = useRef()
    
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            {/* Decorative Element */}
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '-3%', lg: '-3%', md: '-3%', sm: '0%', xs: '0%' }, left: { xl: '6%', lg: '6%', md: '6%', sm: '3%', xs: '3%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: screenSize < 900 ? '92%' : '97%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', gap: '1.5rem' }}>
                
                {/* Title and Description (Updated for Health Content) */}
                <Box sx={{ width: screenSize < 900 ? '90%' : '87%', display: 'flex', flexDirection: 'column', gap: '1.5rem', margin:'0 auto' }}>
                    <Box>
                        <Typography sx={{ color: '#001B58', fontSize: { xl: '35px', lg: '35px', md: '35px', sm: '35px', xs: '28px' }, fontWeight: 'bold' }}>Health Tips & News</Typography>
                    </Box>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Stay informed with the latest insights on blood sugar management, nutrition, and healthy living—curated to support your DMMS journey.</Typography>
                </Box>
                
                {/* Image Carousel (Uses New Health Data) */}
                <Box ref={scrollRef} sx={{
                    display: "flex", flexDirection: "row", gap: '1rem', width: '100%', overflowX: 'scroll', // Explicitly set horizontal scroll
                    scrollBehavior: 'smooth',
                    scrollbarWidth: 'none', // Hide scrollbar for Firefox
                    '-ms-overflow-style': 'none', // Hide scrollbar for IE and Edge
                    '&::-webkit-scrollbar': { height: 0 }, // Hide scrollbar for Chrome/Safari
                    marginTop:'2rem'
                }}>
                    {
                        healthContentData.map((item, i) => {
                            return (
                                <Box 
                                    key={i} 
                                    sx={{ 
                                        flexShrink: 0, // Prevent items from shrinking
                                        width: { xs: '80vw', sm: '40vw', md: '300px' }, // Set a fixed or responsive width
                                        maxWidth: '350px',
                                        height: 'auto',
                                        borderRadius: '8px',
                                        overflow: 'hidden',
                                        boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                                    }}
                                >
                                    <img 
                                        src={item.url} 
                                        alt={item.alt}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
                                    />
                                </Box>
                            )
                        })
                    }
                </Box>
                
            </Box>
        </Box>
    )
}

export default HealthContentFeed;