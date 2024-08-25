import React from "react";
import Home from "./Home";
import ExchangeCalculator from "./ExchangeCalculator";
import { Box } from "@mui/material";
import WhatWeDo from "./WhatWeDo";
import Customer from "./Customer";
import AboutUs from "./AboutUs";
import FAQs from "./FAQs";
import NeedHelp from "./NeedHelp";
import ContactUs from "./ContactUs";
import Footer from "./Footer";
import InstagramPost from "./IntagramPosts";



function LandingPage({ screenHeight, screenSize }) {
    return (
        <Box sx={{ background: '#fff' }}>
            <Home screenHeight={screenHeight} screenSize={screenSize} />
            <ExchangeCalculator screenHeight={screenHeight} screenSize={screenSize} />
            <WhatWeDo screenHeight={screenHeight} screenSize={screenSize} />
            <Customer screenHeight={screenHeight} screenSize={screenSize} />
            <AboutUs screenHeight={screenHeight} screenSize={screenSize} />
            <FAQs screenHeight={screenHeight} screenSize={screenSize}/>
            <InstagramPost screenHeight={screenHeight} screenSize={screenSize}/>
            <NeedHelp screenHeight={screenHeight} screenSize={screenSize}/>
            <ContactUs screenHeight={screenHeight} screenSize={screenSize}/>
            <Footer screenHeight={screenHeight} screenSize={screenSize}/>
        </Box>
    )
}

export default LandingPage;