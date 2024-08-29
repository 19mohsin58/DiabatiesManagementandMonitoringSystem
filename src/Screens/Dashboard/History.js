import { Autocomplete, Box, Button, Container, Grid, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import Inprogress from "../../Components/Inprogress";
import SideNav from "./SideNav";
import { DriveFileRenameOutlineOutlined, Mail, NotificationAdd, Notifications, Person, ReportOutlined, SimCardDownloadOutlined } from "@mui/icons-material";
import Avatar from '@mui/material/Avatar';
import { useNavigate } from "react-router-dom";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Flag from "react-world-flags";
import CountryList from "country-list-with-dial-code-and-flag";

const countries = CountryList.getAll().flatMap(item => item.data)

function History({ setScreen }) {

    const navigate = useNavigate()
    const [country, setCountry] = useState();


    const handleCountryChange = (event, newValue) => {
        setCountry(newValue);
        console.log(newValue)
    };
    const uniqueCountries = Array.from(new Set(countries.map(c => c.code)))
        .map(code => countries.find(c => c.code === code));

    return (
        <Box sx={{
            width: '94.5%',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            marginTop: "1.5rem",
            marginBottom: "1rem",
            background: '#fff',
            borderRadius: '7px',
            paddingBottom: '.5rem'
        }}>


            <Box sx={{
                width: '97%',
                padding: '1rem 1rem',

            }}>
                <Box

                    sx={{ display: 'flex', flexDirection: 'column', gap: '10px', }}>

                    <Typography sx={{ color: '#001B58', fontSize: '25px', fontWeight: '600' }}>Historial de Transacciones</Typography>
                    <Typography sx={{ color: '#c0c0c0', fontSize: '15px' }}>You can View All of your transactions here and even search for them, you can also download the transaction statements.</Typography>
                </Box>


                <Box sx={{ width: '100%', display: 'flex', alignItems: 'end', gap: '.5rem', marginTop: '2rem', }}>
                    <Box sx={{ width: '30%' }}>
                        <Typography sx={{ color: '#001B58', fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>
                            Fecha
                        </Typography>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                                sx={{
                                    width: '90%',
                                    '& .MuiOutlinedInput-root': {
                                        flexDirection: 'row-reverse',
                                        // paddingLeft: '14px',
                                        height: "60px",
                                        '& fieldset': {
                                            borderWidth: '1px',
                                            borderRadius: '10px',
                                        },
                                        '& input': {

                                        },
                                        '&.Mui-focused fieldset': {
                                            borderColor: '#001B58',
                                        },
                                    },
                                    '& .MuiSvgIcon-root': {
                                        display: 'none'
                                    },
                                    '& .css-1yq5fb3-MuiButtonBase-root-MuiIconButton-root': {
                                        width: '100%',
                                        position: 'absolute',
                                        left: 0,
                                        borderRadius: "0",
                                        height: '100%',
                                        justifyContent: 'start'
                                    }

                                }}

                            />
                        </LocalizationProvider>
                    </Box>
                    <Box sx={{ width: '30%' }}>
                        <Typography sx={{ color: '#001B58', fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>
                            Estado
                        </Typography>
                        <Autocomplete
                            id="country-select"

                            options={uniqueCountries}
                            autoHighlight
                            getOptionLabel={(option) => `${option.name}`}
                            onChange={handleCountryChange}

                            value={country}
                            renderOption={(props, option) => (
                                <li style={{ fontSize: '14px' }} {...props} key={option.name}>
                                    <Flag code={option.code} style={{ width: '24px', marginRight: '8px' }} /> {option.name}
                                </li>
                            )}
                            style={{ width: '90%', }}
                            sx={{
                                '& .MuiInputBase-root': {
                                    height: "60px",
                                    '& fieldset': {
                                        borderWidth: '1px',
                                        borderRadius: '10px',
                                    },
                                    '&:hover fieldset': {

                                    },
                                    '&.Mui-focused fieldset': {
                                        borderColor: '#001B58',
                                    },
                                }
                            }}

                            renderInput={(params) => (
                                <TextField
                                    placeholder="Select a State"
                                    {...params}
                                    inputProps={{

                                        ...params.inputProps,

                                    }}
                                // InputProps={{
                                //     ...params.InputProps,
                                //     startAdornment: (
                                //         <Flag code={country.code} style={{ width: '24px', marginRight: '8px' }} />
                                //     ),
                                //     value: (
                                //         <>
                                //             <Flag code={country.code} style={{ width: '24px', marginRight: '8px' }} />
                                //             +{country.dial_code}
                                //         </>
                                //     ),
                                // }}
                                />
                            )}
                        />
                    </Box>
                    <Box sx={{ width: '30%', }}>
                        <button style={{ width: '50%', padding: '15px 2px', border: 'none', background: '#0065D7', color: '#fff', borderRadius: '20px', cursor: 'pointer' }}>Buscar</button>
                    </Box>
                </Box>

            </Box>


            <Box sx={{
                width: '97%',
                background: '#fff',
                padding: '1rem 1rem',

            }}>
                <Box sx={{ width: '100%', display: 'flex', alignItems: "center", justifyContent: 'space-between', borderBottom: '1.2px solid #c0c0c0', paddingBottom: '1rem' }}>
                    <Typography sx={{ color: "#001B58", fontWeight: 'bold', fontSize: '17px' }}>Financial Transacciones</Typography>
                    <SimCardDownloadOutlined sx={{ color: "#001B58", }} />
                </Box>

                {[...Array(6)].map((item, index) => {
                    return (
                        <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}>
                            <Box sx={{ width: '30%', borderRight: '1px solid #c0c0c0', padding: '0rem 1rem', marginTop: '1rem' }}>
                                <Typography sx={{ color: '#c0c0c0' }}>Transactions</Typography>
                                <Box sx={{ width: '100%', display: 'flex', justifyContent: "space-between" }}>
                                    <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>Robert</Typography>
                                    <Typography sx={{ color: '#0065D7', fontWeight: 'bold', }}>$234</Typography>
                                </Box>
                            </Box>

                            <Box sx={{ width: '30%', borderRight: '1px solid #c0c0c0', padding: '0rem 1rem', marginTop: '1rem' }}>
                                <Typography sx={{ color: '#c0c0c0' }}>Bank Accounts</Typography>
                                <Box sx={{ width: '100%', display: 'flex', justifyContent: "space-between" }}>
                                    <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>US State Bank</Typography>
                                    <Typography sx={{ color: '#0065D7', fontWeight: 'bold', }}>#324152674</Typography>
                                </Box>
                            </Box>

                            <Box sx={{ width: '30%', padding: '0rem 1rem', marginTop: '1rem' }}>
                                <Typography sx={{ color: '#c0c0c0' }}>Total Transferred Amount</Typography>
                                <Box sx={{ width: '100%', display: 'flex', justifyContent: "space-between" }}>

                                    <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>$23,321</Typography>
                                </Box>
                            </Box>
                        </Box>
                    )
                }

                )

                }
            </Box>
        </Box>
    )
}

export default History;