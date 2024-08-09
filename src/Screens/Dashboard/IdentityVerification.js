import React, { useState } from "react";
import { Button, Checkbox, FormControlLabel, Box, Typography } from "@mui/material";

function IdentityVerification({ screenHeight }) {
    const [selectedOptions, setSelectedOptions] = useState({
        dni: false,
        nie: false,
        passport: false,
    });

    const handleChange = (event) => {
        setSelectedOptions({
            ...selectedOptions,
            [event.target.name]: event.target.checked,
        });
    };

    const handleSubmit = () => {
        console.log("Selected options:", selectedOptions);
    };

    return (
        <Box sx={{ width: '100%', height: screenHeight / 1.19, display: "flex", alignItems: 'center', justifyContent: 'center' }}>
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
                <Typography variant="h6" fontWeight="bold" color='#001B58' gutterBottom>
                    Verify Your Identity
                </Typography>
                <Typography variant="body2" color="GrayText" gutterBottom>
                    Let’s get started with setting up your dashboard.
                </Typography>
                <Box sx={{ display: "flex", gap: 2, marginTop: 3 }}>
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={selectedOptions.dni}
                                onChange={handleChange}
                                name="dni"
                                sx={{
                                    "&.Mui-checked": {
                                        color: selectedOptions.dni ? "#1e73e9" : "black",
                                    },

                                }}
                            />
                        }
                        label="DNI"
                        sx={{
                            color: selectedOptions.dni ? "#1e73e9" : "black",
                            "& .MuiTypography-root": {
                                // fontWeight: selectedOptions.dni ? "bold" : "normal",
                            },
                        }}

                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={selectedOptions.nie}
                                onChange={handleChange}
                                name="nie"
                                sx={{
                                    "&.Mui-checked": {
                                        color: selectedOptions.nie ? "#1e73e9" : "black",
                                    },
                                }}
                            />
                        }
                        label="NIE"
                        sx={{
                            color: selectedOptions.nie ? "#1e73e9" : "black",
                            "& .MuiTypography-root": {
                                // fontWeight: selectedOptions.dni ? "bold" : "normal",
                            },
                        }}
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={selectedOptions.passport}
                                onChange={handleChange}
                                name="passport"
                                sx={{
                                    "&.Mui-checked": {
                                        color: selectedOptions.passport ? "#1e73e9" : "black",
                                    },
                                }}
                            />
                        }
                        label="Passport"
                        sx={{
                            color: selectedOptions.passport ? "#1e73e9" : "black",
                            "& .MuiTypography-root": {
                                // fontWeight: selectedOptions.dni ? "bold" : "normal",
                            },
                        }}
                    />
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
            </Box>
        </Box>
    );
}

export default IdentityVerification;
