import React, { useRef, useState } from "react";
import { Autocomplete, Box, InputAdornment, TextField, Typography } from "@mui/material";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Link, useNavigate } from "react-router-dom";
import { CheckBox, KeyboardArrowRight } from "@mui/icons-material";
import CircleIcon from '@mui/icons-material/Circle';
import { styled } from '@mui/material/styles';
import Switch from '@mui/material/Switch';
import Slider from "../Components/Slider";

// --- Placeholder/External Library Data ---
// NOTE: These variables rely on external libraries (CountryList, Flag)
// Dummy Data for demonstration
const CountryList = {
    getAll: () => [{ data: [{ name: 'United States', code: 'US', dial_code: '+1' }, { name: 'Pakistan', code: 'PK', dial_code: '+92' }, { name: 'Spain', code: 'ES', dial_code: '+34' }] }]
};
const countries = CountryList.getAll().flatMap(item => item.data);
const Flag = ({ code, style }) => <div style={{ ...style, backgroundColor: '#ccc', width: '24px', height: '18px' }} title={code}></div>;

// --- Step 1: Registration (Email & Password) ---
function Registration({ setSteps }) {
    return (
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '2px' }, width: { xl: '76.4%', lg: '76.4%', md: '76.4%', sm: '76.4%', xs: '96%' }, alignItems: 'center', }}>
                <Typography sx={{ color: '#0065D7', display: 'flex', alignItems: 'center', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '2px' }, fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}><CircleIcon sx={{ width: '0.3em' }} /> Account Setup</Typography>
                <Typography sx={{ display: 'flex', alignItems: 'center', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}>- - - <KeyboardArrowRight sx={{ width: '0.8em' }} /> Health Profile</Typography>
                <Typography sx={{ display: 'flex', alignItems: 'center', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}>- - - <KeyboardArrowRight sx={{ width: '0.8em' }} /> Email Verification</Typography>
            </Box>

            <Box sx={{ width: '76.4%', }} >
                <Typography sx={{ color: '#001B58', fontSize: { xl: '30px', lg: '28px', md: '25px', sm: '20px', xs: '20px' }, marginBottom: '8px', fontWeight: 'bold' }}>Create Your DMMS Account</Typography>
                <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}>Securely set up your login details. You will provide health information in the next step.</Typography>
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


                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                        Confirm Password
                    </Typography>
                    <TextField type="password" placeholder="Confirm Password" sx={{ width: '100%' }} />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'row', gap: '1rem', alignItems: 'center' }}>
                    <input type="checkbox" style={{ outline: 'none', border: 'none', width: '15px' }} />
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}> I agree with the <a style={{ color: '#0065D7' }}>Privacy Policy</a> and <a style={{ color: '#0065D7' }}>Terms of Use</a>.</Typography>
                </Box>
                
                <Box>
                    <button
                        onClick={() => {
                            // Backend action: Validate Step 1 data
                            setSteps(2); 
                        }}
                        style={{
                            width: '100%', borderRadius: '25px', background: '#0065D7', color: '#fff', outline: 'none',
                            border: 'none', padding: '16px 0px', margin: '1rem 0rem', cursor: 'pointer'
                        }}> Next: Health Profile </button>
                </Box>

                <Box sx={{ width: '100%', textAlign: 'center', marginBottom:'1.5rem' }}>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}> Already have account? <Link to={'/Login'} style={{ color: '#0065D7', textDecoration: 'none' }}>Login</Link>.</Typography>
                </Box>
            </Box>


        </Box>
    )
}

// --- Step 2: PersonalInfo (Health Profile) ---
function PersonalInfo({ setSteps }) {
    const [country, setCountry] = useState(countries[92] || countries[0]);
    const [phoneNumber, setPhoneNumber] = useState('');

    const handleCountryChange = (event, newValue) => {
        setCountry(newValue);
    };

    const handlePhoneNumberChange = (event) => {
        setPhoneNumber(event.target.value);
    };

    const diabetesTypes = ['Type 1', 'Type 2', 'Gestational', 'Pre-Diabetic', 'Other'];
    const userRoles = ['Patient', 'Doctor/Clinician'];


    return (
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, width: { xl: '76.4%', lg: '76.4%', md: '76.4%', sm: '76.4%', xs: '96%' }, alignItems: 'center' }}>
                {/* Clickable Back Button for Step 1 */}
                <Typography 
                    onClick={() => setSteps(1)}
                    sx={{ 
                        color: '#0065D7', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, 
                        fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' },
                        cursor: 'pointer', // Make it visually clickable
                        textDecoration: 'underline'
                    }}>
                    <CheckBox sx={{ width: '1em' }} /> Account Setup
                </Typography>
                <Typography sx={{ color: '#0065D7', display: 'flex', alignItems: 'center', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}> <CircleIcon sx={{ width: '0.3em' }} /> Health Profile</Typography>
                <Typography sx={{ display: 'flex', alignItems: 'center', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}>- - - <KeyboardArrowRight sx={{ width: '0.8em' }} /> Email Verification</Typography>
            </Box>

            <Box sx={{ width: '76.4%', }} >
                <Typography sx={{ color: '#001B58', fontSize: { xl: '30px', lg: '28px', md: '25px', sm: '20px', xs: '20px' }, marginBottom: '8px', fontWeight: 'bold' }}>Tell Us About Yourself</Typography>
                <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}>Please provide your personal details and select your user role.</Typography>
            </Box>

            <Box sx={{ width: '76.4%', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                
                {/* Full Name */}
                <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', width: '100%', gap: '1rem' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '49%' }}>
                        <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>First Name</Typography>
                        <TextField type="text" placeholder="First Name" sx={{ width: '100%' }} />
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px', width: '49%' }}>
                        <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>Last Name</Typography>
                        <TextField type="text" placeholder="Last Name" sx={{ width: '100%' }} />
                    </Box>
                </Box>
                
                {/* User Role Selector */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>I am a:</Typography>
                    <Autocomplete
                        options={userRoles}
                        getOptionLabel={(option) => option}
                        renderInput={(params) => <TextField {...params} placeholder="Select User Role (Patient or Doctor)" variant="outlined" />}
                    />
                </Box>

                {/* Diabetes Type Selector */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>Diabetes Type</Typography>
                    <Autocomplete
                        options={diabetesTypes}
                        getOptionLabel={(option) => option}
                        renderInput={(params) => <TextField {...params} placeholder="Select Type of Diabetes" variant="outlined" />}
                    />
                </Box>

                {/* Date of Birth */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>Date of Birth</Typography>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                            // Placeholder styling: adjust as needed
                            sx={{
                                '& .MuiInputBase-root': {
                                    flexDirection: 'row-reverse',
                                    paddingLeft: '14px'
                                },
                            }}
                        />
                    </LocalizationProvider>
                </Box>

                {/* Phone Number (Country Code selector maintained) */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>Phone Number</Typography>
                    <div style={{ display: 'flex', alignItems: 'center', width: '100%', margin: '0 auto' }}>
                        <Autocomplete
                            options={countries}
                            autoHighlight
                            getOptionLabel={(option) => `${option.dial_code}`}
                            onChange={handleCountryChange}
                            value={country}
                            renderOption={(props, option) => (
                                <li style={{ fontSize: '14px' }} {...props}>
                                    <Flag code={option.code} style={{ width: '24px', marginRight: '8px' }} /> {option.dial_code}
                                </li>
                            )}
                            style={{ width: '25%', marginRight: '-1.3px', }}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    InputProps={{
                                        ...params.InputProps,
                                        startAdornment: (
                                            <Flag code={country.code} style={{ width: '24px', marginRight: '8px' }} />
                                        ),
                                        value: (
                                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                <Flag code={country.code} style={{ width: '24px', marginRight: '8px' }} />
                                                +{country.dial_code}
                                            </Box>
                                        ),
                                    }}
                                />
                            )}
                        />
                        <TextField
                            id="phone-number"
                            placeholder="3033529829"
                            variant="outlined"
                            value={phoneNumber}
                            onChange={handlePhoneNumberChange}
                            sx={{ width: '75%', }}
                        />
                    </div>
                </Box>


                <Box>
                    <button
                        onClick={() => {
                            // Backend action: Submit Step 2 data and send verification email
                            setSteps(3); 
                        }}
                        style={{
                            width: '100%', borderRadius: '25px', background: '#0065D7', color: '#fff', outline: 'none',
                            border: 'none', padding: '16px 0px', margin: '1rem 0rem', cursor: 'pointer'
                        }}> Next: Verify Email </button>
                </Box>
            </Box>


        </Box>
    )
}

// --- Step 3: FinalStep (Verification) ---
function FinalStep({ setSteps }) {
    const inputRefs = useRef([]);
    const [code, setCode] = useState([])
    const handleChange = (event, index) => {
        const { value } = event.target;
        if (value.length === 1 && index < 5) {
            inputRefs.current[index + 1].focus();
        }
        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);
    };

    const handleResend = () => {
        console.log("Resend code button clicked. Triggering API endpoint to resend verification email.");
        // Add a visual notification here (e.g., "Code resent!")
    }

    return (
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, width: { xl: '76.4%', lg: '76.4%', md: '76.4%', sm: '76.4%', xs: '96%' }, alignItems: 'center' }}>
                {/* Clickable Back Button for Step 1 */}
                <Typography 
                    onClick={() => setSteps(1)}
                    sx={{ 
                        color: '#0065D7', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, 
                        fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' },
                        cursor: 'pointer', // Make it visually clickable
                        textDecoration: 'underline'
                    }}>
                    <CheckBox sx={{ width: '1em' }} /> Account Setup
                </Typography>
                 {/* Clickable Back Button for Step 2 */}
                <Typography 
                    onClick={() => setSteps(2)}
                    sx={{ 
                        color: '#0065D7', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, 
                        fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' },
                        cursor: 'pointer', // Make it visually clickable
                        textDecoration: 'underline'
                    }}>
                    <CheckBox sx={{ width: '1em' }} /> Health Profile
                </Typography>
                <Typography sx={{ color: '#0065D7', display: 'flex', alignItems: 'center', gap: { xl: '10px', lg: '10px', md: '10px', sm: '10px', xs: '5px' }, fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '11px', xs: '10px' } }}>{code.length === 6 ? <CheckBox sx={{ width: '1em' }} /> : <> - - - <KeyboardArrowRight sx={{ width: '0.8em' }} />  <CircleIcon sx={{ width: '0.3em' }} /></>} Email Verification</Typography>
            </Box>

            <Box sx={{ width: '76.4%', }} >
                <Typography sx={{ color: '#001B58', fontSize: { xl: '30px', lg: '28px', md: '25px', sm: '20px', xs: '20px' }, marginBottom: '8px', fontWeight: 'bold' }}>Verify Your Email</Typography>
                <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}>We have sent a confirmation code to your email address.<br /> Please check your spam folder if you do not receive it immediately.</Typography>
            </Box>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '76.4%' }}>
                {[...Array(6)].map((_, index) => (
                    <TextField
                        key={index}
                        inputRef={(el) => (inputRefs.current[index] = el)}
                        onChange={(e) => handleChange(e, index)}
                        inputProps={{ maxLength: 1, }}
                        placeholder="0"
                        sx={{
                            width: '70px',
                            '& .MuiOutlinedInput-root': {
                                height: { xl: "90px", lg: "80px", md: "80px" },
                                textAlign: 'center',
                            },
                            '& .MuiInputBase-input': {
                                textAlign: 'center',
                                borderColor: 'blue',
                            }
                        }}
                    />
                ))}
            </div>
            <Box sx={{ width: "76.4%" }}>
                <button
                    onClick={() => {
                        console.log("Verification successful. Proceed to Dashboard.");
                        // Logic to navigate user to /dashboard after successful verification
                        // navigate('/dashboard'); 
                    }}
                    style={{
                        width: '100%', borderRadius: '25px', background: '#0065D7', color: '#fff', outline: 'none',
                        border: 'none', padding: '16px 0px', margin: '1rem 0rem', cursor: 'pointer'
                    }}> Complete Registration </button>
            </Box>

            <Box sx={{ width: '100%', textAlign: 'center' }}>
                {/* Resend Code Button Logic */}
                <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}> Did'nt Recieve any code? <a onClick={handleResend} style={{ color: '#0065D7', textDecoration: 'underline', cursor: 'pointer' }}>Resend Code</a>.</Typography>
            </Box>
        </Box>
    )
}


// --- Main Wrapper Component (SignUpForm.js) ---
function SignUpForm({ screenHeight, setScreenHeight, screenSize }) {
    const [formData, setFormData] = useState({})
    const [steps, setSteps] = useState(1)
    return (
        <Box sx={{ width: '100%', display: 'flex',flexDirection:{xl:'row', lg:'row', md:'row', sm:'column-reverse', xs:'column-reverse'} }}>
            <Box sx={{ width: { xl: '65%', lg: '65%', md: '60%', sm: '100%', xs: '100%' }, paddingTop: { xl: '7rem', lg: '7rem', md: '7rem', sm: '1rem', xs: '1rem' } }}>
                {
                    steps === 1 ? <Registration setSteps={setSteps} formData={formData} setFormData={setFormData} /> :
                        steps === 2 ? <PersonalInfo setSteps={setSteps} formData={formData} setFormData={setFormData} /> :
                        steps === 3 && <FinalStep setSteps={setSteps} formData={formData} setFormData={setFormData} />

                }
            </Box>
            <Box sx={{ width: { xl: '34%', lg: '34%', md: '39%', sm: '76.4%', xs: '76.4%' }, display: { xl: 'flex', lg: 'flex', md: 'flex', sm: 'flex', xs: 'flex' }, flexDirection: 'column', justifyContent: 'center', height: { xl: screenHeight, lg: screenHeight, md: screenHeight, sm: screenHeight / 1.5, xs: screenHeight / 1.5 }, margin: { xs: "0 auto", sm: "0 auto", xl: 'none', lg: "none", md: 'none' } }}>
                <Slider screenHeight={screenHeight} screenSize={screenSize} />
            </Box>
        </Box>
    )
}

export default SignUpForm;