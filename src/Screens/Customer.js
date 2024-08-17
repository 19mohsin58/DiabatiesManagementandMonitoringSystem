import { Autocomplete, Box, Button, Container, Grid, InputAdornment, TextField, Typography } from "@mui/material";
import React, { useRef, useState } from "react";
import { ArrowDownwardOutlined, ArrowLeftOutlined, ArrowRight, East, KeyboardArrowDownOutlined, Mail, NotificationAdd, Notifications, Person, ReportOutlined, SyncAltRounded, West } from "@mui/icons-material";
import Avatar from '@mui/material/Avatar';
import Cards from "../Components/Cards";


const carouselData = [
    {
        name: "Jordan K.",
        title: "CEO @JayCorps",
        image: "https://i.pravatar.cc/300?img=1", // Replace with the image URL
        role: "Entrepreneur",
        testimonial: "I am the CEO at Jay Corporations. I use most of the time the services of Cococambios and I don’t have seen a digital exchange service like this. I recommend using their services. This currency exchange service has changed my life.",
        weeksAgo: "3 weeks ago",
        rating: 5,
    },
    {
        name: "Malcolm C.",
        title: "Entrepreneur",
        image: "https://i.pravatar.cc/300?img=2", // Replace with the image URL
        role: "Entrepreneur",
        testimonial: "I am the CEO at Jay Corporations. I use most of the time the services of Cococambios and I don’t have seen a digital exchange service like this. I recommend using their services. This currency exchange service has changed my life.",
        weeksAgo: "11 weeks ago",
        rating: 5,
    },
    {
        name: "Sarah L.",
        title: "Digital Marketing",
        image: "https://i.pravatar.cc/300?img=3", // Replace with the image URL
        role: "Digital Marketing",
        testimonial: "I am the CEO at Jay Corporations. I use most of the time the services of Cococambios and I don’t have seen a digital exchange service like this. I recommend using their services. This currency exchange service has changed my life.",
        weeksAgo: "3 weeks ago",
        rating: 5,
    },
    {
        name: "Jordan K.",
        title: "CEO @JayCorps",
        image: "https://i.pravatar.cc/300?img=1", // Replace with the image URL
        role: "Entrepreneur",
        testimonial: "I am the CEO at Jay Corporations. I use most of the time the services of Cococambios and I don’t have seen a digital exchange service like this. I recommend using their services. This currency exchange service has changed my life.",
        weeksAgo: "3 weeks ago",
        rating: 5,
    },
    {
        name: "Malcolm C.",
        title: "Entrepreneur",
        image: "https://i.pravatar.cc/300?img=2", // Replace with the image URL
        role: "Entrepreneur",
        testimonial: "I am the CEO at Jay Corporations. I use most of the time the services of Cococambios and I don’t have seen a digital exchange service like this. I recommend using their services. This currency exchange service has changed my life.",
        weeksAgo: "11 weeks ago",
        rating: 5,
    },
];

function Customer({ screenSize }) {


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
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top:{xl:'-7%', lg:'-7%', md:'-7%', sm:'0%', xs:'0%'}, left: {xl:'6%', lg:'6%', md:'6%', sm:'3%', xs:'3%'}, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', alignItems: 'center', gap: '1.5rem' }}>
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
                    <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bold' }}>What our <span style={{ color: '#0065D7', fontSize: '30px', }}>Customer Says</span></Typography>

                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>

                </Box>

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
                                <Box>
                                    <Cards currentItem={item} index={i} />
                                </Box>
                            )
                        })
                    }
                </Box>

                <Box sx={{ width: '89%', display: 'flex', justifyContent: {xl:'flex-end', lg:'flex-end', md:'flex-end', sm:'flex-end', xs:'center'}, gap: '1rem' }}>
                    <button onClick={handleScrollRight} style={{ padding: '10px 16px', background: "#fff", border: '.5px solid gray', borderRadius: '50%', cursor: 'pointer' }}><West sx={{ color: "#0065D7", width: '0.7em' }} /></button>
                    <button onClick={handleScroll} style={{ padding: '10px 16px', background: "#0065D7", border: 'none', borderRadius: '50%', cursor: 'pointer' }}><East sx={{ color: "#fff", width: '0.7em' }} /></button>
                </Box>
            </Box>

        </Box>
    )
}

export default Customer;