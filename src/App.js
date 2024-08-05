
import NavBar from './Components/NavBar';
import './App.css';
import Slider from './Components/Slider';
import { useState } from 'react';
import { Box } from '@mui/material';
import SignUpForm from './Screens/SignupForm';
import InnerApp from './Routes/InnerApp';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Dashboard from './Screens/Dashboard/Dashboard';
function App() {
  const [user, setUser] = useState(false)
  return (
    <Router>
      {
        user ? 
        <Dashboard />
        :
        <InnerApp setUser={setUser} />
      }
    </Router>
  );
}

export default App;
