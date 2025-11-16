import React, { useRef, useState } from "react";
import { Autocomplete, Box, InputAdornment, TextField, Typography } from "@mui/material";
import Slider from "../Components/Slider";
import Switch from '@mui/material/Switch';
import { Link, useNavigate, useNavigation } from "react-router-dom";
import { styled } from '@mui/material/styles';

const AntSwitch = styled(Switch)(({ theme }) => ({
    width: 38,
    height: 19,
    padding: 0,
    display: 'flex',
    '&:active': {
        '& .MuiSwitch-thumb': {
            width: 22,
        },
        '& .MuiSwitch-switchBase.Mui-checked': {
            transform: 'translateX(9px)',
        },
    },
    '& .MuiSwitch-switchBase': {
        padding: 2,
        '&.Mui-checked': {
            transform: 'translateX(19px)',
            color: '#fff',
            '& + .MuiSwitch-track': {
                opacity: 1,
                backgroundColor: theme.palette.mode === 'dark' ? '#177ddc' : '#0065D7',
            },
        },
    },
    '& .MuiSwitch-thumb': {
        boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
        width: 15,
        height: 15,
        borderRadius: 6,
        transition: theme.transitions.create(['width'], {
            duration: 200,
        }),
    },
    '& .MuiSwitch-track': {
        borderRadius: 18 / 2,
        opacity: 1,
        backgroundColor:
            theme.palette.mode === 'dark' ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.25)',
        boxSizing: 'border-box',
    },
}));




function LoginForm({ screenHeight, setUser, screenSize }) {

    const [checked, setChecked] = useState(true);

    const handleChange = (event) => {
        setChecked(event.target.checked);
    };

    const navigate = useNavigate()

    const handleSignIn = () => {
        // Placeholder logic for sign-in
        // In the Spring Boot backend, this would be a POST request to /api/auth/login
        console.log("Attempting to sign in user...");
        
        // Assuming successful sign-in
        // This is where you would get user data and check their role (Patient or Doctor)
        setUser(true); 
        navigate('/dashboard'); // Navigate to a central dashboard after successful sign-in
    };


    return (
        <Box sx={{ width: '100%', display: 'flex', flexDirection: { xl: 'row', lg: 'row', md: 'row', sm: 'column-reverse', xs: 'column-reverse' } }}>
            <Box sx={{ width: { xl: '65%', lg: '65%', md: '60%', sm: '100%', xs: '100%' }, paddingTop: { xl: '9rem', lg: '8rem', md: '7rem', sm: '3.5rem', xs: '3.5rem' } }}>
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>


                    <Box sx={{ width: '76.4%', }} >
                        <Typography sx={{ color: '#001B58', fontSize: { xl: '30px', lg: '28px', md: '25px', sm: '25px', xs: '25px' }, marginBottom: '8px', fontWeight: 'bold' }}>Access Your DMMS Account</Typography>
                        <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '14px', xs: '14px' } }}>Sign in to start logging your sugar levels, track your meals, and monitor your health reports.</Typography>
                    </Box>

                    <Box sx={{ width: '76.4%', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                                Email
                            </Typography>
                            <TextField type="email" placeholder="example@dmms.com" sx={{ width: '100%' }} />
                        </Box>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                                Password
                            </Typography>
                            <TextField type="password" placeholder="Password" sx={{ width: '100%' }} />
                        </Box>

                        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'end' }}>
                            <Typography sx={{}}><Link style={{ textDecoration: 'none', color: '#0065D7' }} to={'/ForgotPassword'}>Forgot Password?</Link></Typography>
                        </Box>


                        <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <AntSwitch checked={checked} onChange={handleChange} inputProps={{ 'aria-label': 'remember login state' }} />
                            <p style={{ color: '#0065D7', fontFamily: 'sans-serif' }}>
                                Keep me logged in.
                            </p>
                        </Box>


                        <Box>
                            <button
                                onClick={handleSignIn}
                                style={{
                                    width: '100%',
                                    borderRadius: '25px',
                                    background: '#0065D7',
                                    color: '#fff',
                                    outline: 'none',
                                    border: 'none',
                                    padding: '16px 0px',
                                    margin: '1rem 0rem',
                                    cursor: 'pointer'
                                }}> Sign In</button>
                        </Box>

                        <Box sx={{ width: '100%', textAlign: 'center' }}>
                            <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '14px', xs: '14px' } }}> Don't Have an Account yet? <Link to={'/Signup'} style={{ color: '#0065D7', textDecoration: 'none' }}>Sign Up Now</Link>.</Typography>
                        </Box>
                    </Box>


                </Box>
            </Box>


            <Box sx={{ width: { xl: '34%', lg: '34%', md: '39%', sm: '76.4%', xs: '76.4%' }, display: { xl: 'flex', lg: 'flex', md: 'flex', sm: 'flex', xs: 'flex' }, flexDirection: 'column', justifyContent: 'center', height: { xl: screenHeight, lg: screenHeight, md: screenHeight, sm: screenHeight / 1.5, xs: screenHeight / 1.5 }, margin: { xs: "0 auto", sm: "0 auto", xl: 'none', lg: "none", md: 'none' } }}>
                <Slider screenHeight={screenHeight} screenSize={screenSize} />
            </Box>
        </Box>
    )
}

export default LoginForm;