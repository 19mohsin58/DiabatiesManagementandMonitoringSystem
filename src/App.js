
import NavBar from './Components/NavBar';
import './App.css';
import Slider from './Components/Slider';
import { useEffect, useState } from 'react';
import { Box } from '@mui/material';
import SignUpForm from './Screens/SignupForm';
import InnerApp from './Routes/InnerApp';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Dashboard from './Screens/Dashboard/Dashboard';
function App() {
  const [user, setUser] = useState(false)
  const [screenSize, setScreenSize] = useState(window.innerWidth)
  const [screenHeight, setScreenHeight] = useState(window.innerHeight)

  useEffect(()=>{
    const handleResize = () => {
        setScreenSize(window.innerWidth);
        setScreenHeight(window.innerHeight)
    };

    window.addEventListener('resize', handleResize);

    return () => {
        window.removeEventListener('resize', handleResize);
    };
}, []);

  return (
    <Router>
      {
        user ? 
        <Dashboard screenSize={screenSize} screenHeight={screenHeight} setUser={setUser} />
        :
        <InnerApp screenHeight={screenHeight} setScreenHeight={setScreenHeight} setUser={setUser} screenSize={screenSize} />
      }
    </Router>
  );
}

export default App;
