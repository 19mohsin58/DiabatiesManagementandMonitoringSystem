import { Box, TextField, Typography } from "@mui/material";
import React, { useEffect, useRef } from "react";
import Contact from '../Components/Assets/Contact.png'
import Cards from '../Components/Cards'
import { useNavigate } from "react-router-dom";
import insta1 from '../Components/Assets/Insta 1.png'
import insta2 from '../Components/Assets/Insta 2.png'
import insta3 from '../Components/Assets/Insta 3.png'

function InstagramPost({ screenHeight, screenSize }) {
    const navigate = useNavigate()
    const scrollRef = useRef()

    // const handleScroll = () => {
    //     if (scrollRef.current) {
    //         scrollRef.current.scrollLeft += 170;
    //     }
    // };

    // useEffect(() => {
    //     // Ensure the effect runs after the component is mounted and the ref is available
    //     handleScroll();
    // }, []); // Note: Empty dependency array ensures this runs only once after the initial render
     
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '-3%', lg: '-3%', md: '-3%', sm: '0%', xs: '0%' }, left: { xl: '6%', lg: '6%', md: '6%', sm: '3%', xs: '3%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: screenSize < 900 ? '92%' : '97%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', gap: '1.5rem' }}>
                <Box sx={{ width: screenSize < 900 ? '90%' : '87%', display: 'flex', flexDirection: 'column', gap: '1.5rem', margin:'0 auto' }}>
                    <Box>
                        <Typography sx={{ color: '#001B58', fontSize: { xl: '35px', lg: '35px', md: '35px', sm: '35px', xs: '28px' }, fontWeight: 'bold' }}>Our Instagram</Typography>
                    </Box>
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
                        [insta1, insta2, insta3, insta1, insta2, insta3].map((item, i) => {
                            return (
                                <Box>
                                    <img src={item} height='auto' width={'auto'} />
                                </Box>
                            )
                        })
                    }
                </Box>
               
            </Box>
        </Box>
    )
}

export default InstagramPost