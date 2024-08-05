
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

function InnerApp() {
    const [screenHeight, setScreenHeight] = useState(window.innerHeight)


    return (
        <div style={{ margin: '0px', padding: '0px', position: "relative" }}>
            <NavBar screenHeight={screenHeight} />
            <Routes>
                <Route element={<Home screenHeight={screenHeight} setScreenHeight={setScreenHeight} />} path='/' />
                <Route element={<WhoWeAre screenHeight={screenHeight} setScreenHeight={setScreenHeight} />} path='/WhoWeAre' />
                <Route element={<ContactUs screenHeight={screenHeight} setScreenHeight={setScreenHeight} />} path='/ContactUs' />
                <Route element={<AboutUs screenHeight={screenHeight} setScreenHeight={setScreenHeight} />} path='/AboutUs' />
                <Route element={<FAQs screenHeight={screenHeight} setScreenHeight={setScreenHeight} />} path='/FAQs' />
                <Route element={<SignUpForm screenHeight={screenHeight} setScreenHeight={setScreenHeight} />} path='/Signup' />
                <Route element={<LoginForm screenHeight={screenHeight} setScreenHeight={setScreenHeight} />} path='/Login' />
            </Routes>


            <Box sx={{ width: '100px', height: '100px', position: 'fixed', top: '20%', left: '2%', backgroundColor: '#FFCA49', borderRadius: '50%', opacity: '0.1', zIndex:-1 }}>
            </Box>

            <Box sx={{ width: '250px', height: '250px', position: 'fixed', top: '60%', right: '30%', backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.03',zIndex:-1 }}>
            </Box>
        </div>
    );
}

export default InnerApp;
