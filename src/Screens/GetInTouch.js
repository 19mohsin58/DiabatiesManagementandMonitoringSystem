import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import NeedHelp from './NeedHelp';
import Footer from './Footer';
import ContactUs from './ContactUs';
import FAQs from './FAQs';
import contact from '../Components/Assets/Contact.png'

const GetInTouch = (screenSize, screenHeight) => {
    
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', paddingTop: { xl: '9rem', lg: '8rem', md: '7rem', sm: '3.5rem', xs: '3.5rem' } }}>
            <Box sx={{
                width: '85%',
                margin: '0 auto',
                backgroundImage: `url(${contact})`,
                backgroundSize: 'cover', // or 'contain' depending on your need
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                height: '300px',
                marginBottom: '2rem',
                borderRadius: '8px'
            }}>

            </Box>

            <ContactUs screenHeight={screenHeight} screenSize={screenSize?.screenSize} />
            <FAQs screenHeight={screenHeight} screenSize={screenSize?.screenSize} />
            <NeedHelp screenHeight={screenHeight} screenSize={screenSize?.screenSize} />
            <Footer screenHeight={screenHeight?.screenHeight} screenSize={screenSize?.screenSize} />

        </Box>
    );
};

export default GetInTouch;
