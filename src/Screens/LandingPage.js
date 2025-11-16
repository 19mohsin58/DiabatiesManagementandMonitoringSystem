import React from "react";
import Home from "./Home";
import GlucoseLogForm from "./ExchangeCalculator";
import { Box } from "@mui/material";
import ProjectFeatures from "./WhatWeDo";
import Testimonials from "./Customer";
import AboutUs from "./AboutUs";
import FAQs from "./FAQs";
import NeedHelp from "./NeedHelp";
import ContactUs from "./ContactUs";
import Footer from "./Footer";
import HealthContentFeed from "./IntagramPosts";



function LandingPage({ screenHeight, screenSize }) {
    return (
        <Box sx={{ background: '#fff' , display:'flex', flexDirection:'column', gap:'2rem'}}>
            <Home screenHeight={screenHeight} screenSize={screenSize} />
            <GlucoseLogForm screenHeight={screenHeight} screenSize={screenSize} />
            <ProjectFeatures screenHeight={screenHeight} screenSize={screenSize} />
            <Testimonials screenHeight={screenHeight} screenSize={screenSize} />
            <AboutUs screenHeight={screenHeight} screenSize={screenSize} />
            <FAQs screenHeight={screenHeight} screenSize={screenSize}/>
            <HealthContentFeed screenHeight={screenHeight} screenSize={screenSize}/>
            <NeedHelp screenHeight={screenHeight} screenSize={screenSize}/>
            <ContactUs screenHeight={screenHeight} screenSize={screenSize}/>
            <Footer screenHeight={screenHeight} screenSize={screenSize}/>
        </Box>
    )
}

export default LandingPage;