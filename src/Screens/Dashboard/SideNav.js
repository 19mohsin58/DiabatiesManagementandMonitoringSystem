import { Box, Typography } from "@mui/material";
import { useState } from "react";
// Assuming 'azul.png' is the appropriate DMMS dark/color logo
import Logo from '../../Components/Assets/DMMS_Logo.png' 
import { Link, useNavigate } from "react-router-dom";
import { 
    Dashboard, // Used for Dashboard/Start (replacing Timeline)
    AddCircleOutline, // Used for New Log (replacing CurrencyExchange)
    History, // Used for Log History (replacing ContentPasteSearch)
    SettingsOutlined, 
    PersonOutline, // Used for Patient Profile (replacing SupervisorAccountOutlined)
    AnalyticsOutlined, // Used for Reports (replacing AssessmentOutlined)
    LogoutOutlined 
} from '@mui/icons-material';
// Placeholder icon image for the Action Card
import healthLogIcon from '../../Components/Assets/health_logo.png' 

function SideNav({ screen, setScreen, screenHeight, setUser }) {

    const [show, setShow] = useState(false)
    const navigate = useNavigate()

    return (
        <Box sx={{
            width: { xl: '18%', lg: '21%', md: '24%' },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            height: screenHeight, backgroundColor: '#fff', position: 'fixed', overflowY: 'auto',
            // Scrollbar styling maintained for aesthetic
            scrollbarWidth: 'tiny',
            scrollbarColor: '#c5c6c7',
            '&::-webkit-scrollbar': { width: '2px' },
            '&::-webkit-scrollbar-track': { background: '#c5c6c7' },
            '&::-webkit-scrollbar-thumb': { background: '#c5c6c7' },
            '&::-webkit-scrollbar-thumb:hover': { background: '#c5c6c7' },
        }}>
            
            {/* Logo Section */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', lineHeight: 1 }}>
                        <Link to={'/#'} smooth style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', marginBottom: '4px', justifyContent:'center' }}>
                            {/* Use white logo when scrolled, original when not */}
                            <img src={Logo} alt="DMMS Logo" height={40} style={{ marginRight: '10px' }} />
                            <Typography sx={{ fontWeight: 'bold', color: '#001B58', fontSize: '1.5rem' }}>DMMS</Typography>
                        </Link>
                        <Typography 
                            variant="caption" 
                            sx={{ color: '#0065D7', marginTop: '-10px', fontSize: '0.7rem', textAlign:'center', fontStyle:'italic',fontWeight: '600', }}
                        >
                            Diabetes Management <br /> Monitoring System
                        </Typography>
                    </Box>

            {/* Navigation Links (Updated for DMMS) */}
            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '5px' }}>
                
                {/* 1. Dashboard (Overview) */}
                <Link
                    to={'/dashboard'} // Use a generic dashboard path
                    onClick={() => { setScreen('dashboard') }}
                    style={{
                        color: screen === 'dashboard' ? '#0065D7' : '#001B58',
                        textDecoration: 'none',
                        width: '70%', background: screen === 'dashboard' ? '#e8f1fa' : 'none',
                        display: 'flex', gap: '10px', padding: '7px 12px', borderRadius: '5px'
                    }}>
                    <Dashboard sx={{ color: screen === 'dashboard' ? '#0065D7' : '#001B58' }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Dashboard</Typography>
                </Link>

                {/* 2. New Log (Glucose/Meal) */}
                <Link
                    onClick={() => { setScreen('New_Log') }}
                    to={'/New_Log'} // Path for the glucose/meal input form
                    style={{
                        color: screen === 'New_Log' ? '#0065D7' : '#001B58',
                        textDecoration: 'none', width: '70%', display: 'flex', gap: '10px', padding: '7px 12px',
                        borderRadius: '5px', background: screen === 'New_Log' ? '#e8f1fa' : 'none',
                    }}>
                    <AddCircleOutline sx={{ color: screen === 'New_Log' ? '#0065D7' : '#001B58', width: '.9em' }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>New Log</Typography>
                </Link>

                {/* 3. Log History (View Logs) */}
                <Link
                    to={'/history'}
                    onClick={() => { setScreen('history') }}
                    style={{
                        color: screen === 'history' ? '#0065D7' : '#001B58',
                        textDecoration: 'none', width: '70%', display: 'flex', gap: '10px', padding: '7px 12px',
                        borderRadius: '5px', background: screen === 'history' ? '#e8f1fa' : 'none',
                    }}>
                    <History sx={{ color: screen === 'history' ? '#0065D7' : '#001B58', }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Log History</Typography>
                </Link>

                {/* 4. Reports (View Trends/Analytics) */}
                <Link
                    to={'/reports'}
                    onClick={() => { setScreen('reports') }}
                    style={{
                        color: screen === 'reports' ? '#0065D7' : '#001B58',
                        textDecoration: 'none', width: '70%', display: 'flex', gap: '5px', padding: '7px 12px',
                        borderRadius: '5px', background: screen === 'reports' ? '#e8f1fa' : 'none',
                    }}>
                    <AnalyticsOutlined sx={{ color: screen === 'reports' ? '#0065D7' : '#001B58', }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Health Reports</Typography>
                </Link>
                
                {/* 5. Patient Profile (Account Info/Doctor Link) */}
                <Link
                    to={'/profile'}
                    onClick={() => { setScreen('profile') }}
                    style={{
                        color: screen === 'profile' ? '#0065D7' : '#001B58',
                        textDecoration: 'none', width: '70%', display: 'flex', gap: '10px', padding: '7px 12px',
                        borderRadius: '5px', background: screen === 'profile' ? '#e8f1fa' : 'none',
                    }}>
                    <PersonOutline sx={{ color: screen === 'profile' ? '#0065D7' : '#001B58', }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Patient Profile</Typography>
                </Link>


                {/* 6. Settings (Reminders/Preferences) */}
                <Link
                    to={'/settings'}
                    onClick={() => { setScreen('settings') }}
                    style={{
                        color: screen === 'settings' ? '#0065D7' : '#001B58',
                        textDecoration: 'none', width: '70%', display: 'flex', gap: '10px', padding: '7px 12px',
                        borderRadius: '5px', background: screen === 'settings' ? '#e8f1fa' : 'none',
                    }}>
                    <SettingsOutlined sx={{ color: screen === 'settings' ? '#0065D7' : '#001B58', }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Settings</Typography>
                </Link>

                {/* Logout Button */}
                <Link to={'/'} onClick={()=> setUser(false)} style={{ color: '#001B58', textDecoration: 'none', width: '70%', display: 'flex', gap: '10px', padding: '7px 12px', borderRadius: '5px', marginTop: '10px' }}>
                    <LogoutOutlined sx={{ color: '#001B58', transform: 'rotate(180deg)' }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Log Out</Typography>
                </Link>
            </Box>

            {/* Action Card (Updated for DMMS) */}
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', paddingBottom: '20px' }}>
                <Box sx={{
                    width: 180, height: 120, background: '#e8f1fa', borderRadius: '7px', display: 'flex',
                    flexDirection: 'column', alignItems: 'center', padding: '4px 2px', justifyContent: 'space-between'
                }}>
                    <img src={healthLogIcon} alt="Blood Drop Icon" width={50} height={50} />
                    <p style={{ textAlign: 'center', fontSize: '11px', fontFamily: 'sans-serif', color: '#001B58', margin: '1px 0' }}>Time to log your<br />blood sugar reading!</p>
                    <button 
                        onClick={() => { navigate('/new-log'); setScreen('new_log'); }} 
                        style={{ background: '#0065D7', color: '#fff', border: 'none', borderRadius: '20px', padding: '8px 10px', width: '70%', cursor: 'pointer', fontWeight: 'bold' }}
                    >
                        Start Logging
                    </button>
                </Box>
            </Box>
        </Box>
    )
}


export default SideNav;