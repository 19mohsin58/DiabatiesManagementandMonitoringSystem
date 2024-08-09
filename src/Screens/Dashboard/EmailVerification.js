import React, { useRef, useState } from "react";
import { Button, Checkbox, FormControlLabel, Box, Typography, TextField } from "@mui/material";

function EmailVerification({ screenHeight }) {
    const [inputValues, setInputValues] = useState(Array(6).fill(""));
    const inputRefs = useRef([]);
    const [code, setCode] = useState([])
    const handleChange = (event, index) => {
        const newValues = [...inputValues];
        newValues[index] = event.target.value;
        setInputValues(newValues);
        const { value } = event.target;

        if (value.length === 1 && index < 5) {
            inputRefs.current[index + 1].focus();

        }
        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);
    };

    const handleSubmit = () => {
        console.log("Selected options:", code);
    };

    return (
        <Box sx={{ width: '100%', height: screenHeight / 1.5, display: "flex", alignItems: 'center', justifyContent: 'center' }}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: '1rem 1rem',
                    backgroundColor: "#fff",
                    borderRadius: '7px',
                    width: '50%',
                }}
            >
                <Box sx={{ width: '90%' }}>
                    <Typography variant="h6" fontWeight="bold" color='#001B58' gutterBottom>
                        Verify Your Email
                    </Typography>
                    <Typography variant="body2" color="GrayText" gutterBottom>
                        Let’s get started with setting up your dashboard.
                    </Typography>
                </Box>
                <Box sx={{ display: "flex", marginTop: 3, width: '90%', justifyContent: 'space-between' }}>
                    {[...Array(6)].map((_, index) => (
                        <TextField
                            key={index}
                            inputRef={(el) => (inputRefs.current[index] = el)}
                            onChange={(e) => handleChange(e, index)}
                            inputProps={{ maxLength: 1, }}
                            placeholder="0"
                            sx={{
                                width: '14%',
                                '& .MuiOutlinedInput-root': {
                                    height: { xl: "80px", lg: "65px", md: "65px" },
                                    textAlign: 'center',
                                },
                                '& .MuiInputBase-input': {
                                    textAlign: 'center',
                                    borderColor: '#1e73e9',
                                },
                                ...(inputValues[index] && {
                                    "& fieldset": {
                                        borderColor: "#1e73e9",
                                        borderWidth:'2px', // Change border color if there's a value
                                    },
                                }),

                            }}
                        />
                    ))}
                </Box>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSubmit}
                    sx={{
                        width: '90%',
                        borderRadius: '20px',
                        backgroundColor: "#1e73e9",
                        padding: "10px 40px",
                        fontSize: "16px",
                        textTransform: "none",
                        marginTop: 3
                    }}
                >
                    Confirmar
                </Button>
                <Box sx={{ width: '90%', textAlign: 'center', marginTop: 3 }}>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '16px', lg: '15px', md: '15.5px', sm: '13px', xs: '13px' } }}> Did'nt Recieve any code? <a style={{ color: '#0065D7' }}>Send Code</a>.</Typography>
                </Box>
            </Box>
        </Box>
    );
}

export default EmailVerification;
