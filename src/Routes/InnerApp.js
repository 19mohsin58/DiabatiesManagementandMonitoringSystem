
import NavBar from '../Components/NavBar';
import '../App.css';
import Slider from '../Components/Slider';
import { useState } from 'react';
import { Box } from '@mui/material';
import SignUpForm from '../Screens/SignupForm';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginForm from '../Screens/LoginForm';
import Inprogress from '../Components/Inprogress';
import Home from '../Screens/Home';
import WhoWeAre from '../Screens/WhoWeAre';
import ContactUs from '../Screens/ContactUs';
import AboutUs from '../Screens/AboutUs';
import FAQs from '../Screens/FAQs';
import WhatsApp from '../Components/Assets/Whatsapp.png'
import LandingPage from '../Screens/LandingPage';
import PrivacyPolicy from '../Screens/PrivacyPolicy';
import TermsAndConditions from '../Screens/TermsAndConitions';
import GetInTouch from '../Screens/GetInTouch';

function InnerApp({setUser,screenSize,screenHeight,setScreenHeight}) {
    

    const phoneNumber = '+923052908890'; // Replace with your phone number
    const message = ''; // Optional pre-filled message
  
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    return (
        <div style={{ margin: '0px', padding: '0px', position: "relative" }}>
            <NavBar screenHeight={screenHeight} />
            <Routes>
                <Route element={<LandingPage screenHeight={screenHeight} setScreenHeight={setScreenHeight} screenSize={screenSize}/>} path='/' />
                <Route element={<WhoWeAre screenHeight={screenHeight} setScreenHeight={setScreenHeight} />} path='/WhoWeAre' />
                <Route element={<GetInTouch screenHeight={screenHeight} setScreenHeight={setScreenHeight} screenSize={screenSize} />} path='/ContactUs' />
                {/* <Route element={<AboutUs screenHeight={screenHeight} setScreenHeight={setScreenHeight} />} path='/AboutUs' />
                <Route element={<FAQs screenHeight={screenHeight} setScreenHeight={setScreenHeight} />} path='/FAQs' /> */}
                <Route element={<SignUpForm screenHeight={screenHeight} setScreenHeight={setScreenHeight} screenSize={screenSize} />} path='/Signup' />
                <Route element={<LoginForm setUser={setUser} screenHeight={screenHeight} setScreenHeight={setScreenHeight} screenSize={screenSize} />} path='/Login' />
                <Route element={<PrivacyPolicy setUser={setUser} screenHeight={screenHeight} screenSize={screenSize} />} path='/PrivacyPolicies' />
                <Route element={<TermsAndConditions setUser={setUser} screenHeight={screenHeight} screenSize={screenSize} />} path='/Conditions' />
            </Routes>


            {/* <Box sx={{ width: '100px', height: '100px', position: 'fixed', top: '20%', left: '2%', backgroundColor: '#FFCA49', borderRadius: '50%', opacity: '0.1', zIndex:-1 }}>
            </Box> */}

            <Box sx={{ width: '250px', height: '250px', position: 'fixed', top: '60%', right: '30%', backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.03',zIndex:-1 }}>
            </Box>
            <Box sx={{  position: 'fixed', bottom: '3%', left: '2%',zIndex:9999 }}>
               <a href={whatsappLink} target="_blank" rel="noopener noreferrer"> <img src={WhatsApp} height={60} width={60} /> </a>
            </Box>
        </div>
    );
}

export default InnerApp;
