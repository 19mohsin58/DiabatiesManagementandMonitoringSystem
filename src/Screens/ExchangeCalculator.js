import { Autocomplete, Box, Button, Container, Grid, InputAdornment, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { ArrowDownwardOutlined, KeyboardArrowDownOutlined, Mail, NotificationAdd, Notifications, Person, ReportOutlined, SyncAltRounded } from "@mui/icons-material";
import Avatar from '@mui/material/Avatar';




function ExchangeCalculator({ screenSize }) {
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative',marginTop:'2rem' }}>
             <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '-3%', lg: '-3%', md: '-3%', sm: '0%', xs: '0%' }, left: { xl: '6%', lg: '6%', md: '6%', sm: '3%', xs: '3%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
             </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', alignItems: 'center', gap: '1.5rem' }}>
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
                    <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bolder' }}>Exchange Calculator</Typography>
                    {/* <Typography sx={{ color: '#0065D7', fontSize: '30px', fontWeight: 'bolder' }}>Money</Typography> */}
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>

                </Box>

                <Box sx={{ width: '100%', display: 'flex', flexDirection: "column", gap: '1rem', alignItems: 'center', marginTop: '1rem' }}>
                    <Box sx={{ width: '100%', display: 'flex', flexDirection: { xl: 'row', lg: 'row', md: 'row', sm: 'column', xs: 'column' }, justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem', }}>

                        <Box sx={{ width: screenSize > 900 ? '47%' : '100%', display: 'flex', flexDirection: "column", alignItems: screenSize > 900 ? 'flex-end' : 'center', gap: '1rem' }}>
                            <Autocomplete
                                id="company"
                                options={['Euoros', 'Dollars',]}
                                value={'Euoros'}
                                includeInputInList
                                getOptionLabel={(option) => option}
                                sx={{ width: { xl: '35%', lg: '35%', md: '35%', sm: '40%', xs: '55%' } }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        variant="outlined"
                                        sx={{
                                            paddingRight: '5px',

                                            '& .MuiOutlinedInput-root': {
                                                height: "60px",
                                                display: 'flex',
                                                paddingRight: screenSize < 900 && '8px!important',
                                                flexDirection: screenSize < 900 && 'row-reverse',

                                                '& fieldset': {
                                                    borderWidth: '1px',
                                                    borderRadius: '10px',
                                                },
                                                '& .MuiSvgIcon-root': {
                                                    display: 'none'
                                                },
                                                '& .MuiSvgIcon-root[data-testid="KeyboardArrowDownOutlinedIcon"]': {
                                                    display: 'block'
                                                },
                                                '& input': {
                                                    color: "#0065D7",
                                                    textAlign: screenSize > 900 && 'right', // Align text to the right
                                                    flex: screenSize > 900 && 1, // Ensure input takes up remaining space
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#001B58',
                                                },
                                            }
                                        }}
                                        InputProps={{
                                            ...params.InputProps,
                                            startAdornment: (<InputAdornment position={screenSize > 900 ? "start" : "end"}>  <KeyboardArrowDownOutlined />

                                            </InputAdornment>),
                                            disableUnderline: true
                                        }}
                                    />
                                )}
                            />

                            <Typography sx={{ color: '#001B58', fontWeight: 'bold', width: screenSize < 900 ? '100%' : 'auto' }}>How Many <a style={{ textDecoration: 'none', color: "#0065D7" }}>Euros</a> to send?</Typography>
                            {
                                screenSize < 900 &&

                                <TextField type="number" placeholder="Amount in Euros" sx={{
                                    width: '100%',
                                    '& .MuiOutlinedInput-root': {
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
                                    }

                                }}

                                />
                            }
                        </Box>
                        {
                            screenSize > 900 && <Box sx={{ width: '2px', background: '#0065D7', height: '100px' }} >

                            </Box>
                        }
                        {screenSize < 900 && <SyncAltRounded sx={{ color: '#0065D7', transform: 'rotate(90deg) ' }} />}


                        <Box sx={{ width: screenSize > 900 ? '47%' : '100%', display: 'flex', flexDirection: "column", alignItems: screenSize > 900 ? '' : 'center', gap: '1rem' }}>
                            <Autocomplete
                                id="company"
                                options={['Bolivars', 'Dollars',]}
                                value={'Bolivars'}
                                includeInputInList
                                getOptionLabel={(option) => option}
                                sx={{ width: { xl: '35%', lg: '35%', md: '35%', sm: '40%', xs: '55%' } }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        variant="outlined"
                                        sx={{
                                            paddingRight: '5px',
                                            '& .MuiOutlinedInput-root': {
                                                height: "60px",
                                                display: 'flex',
                                                paddingRight: '8px!important',
                                                flexDirection: 'row-reverse',
                                                '& fieldset': {
                                                    borderWidth: '1px',
                                                    borderRadius: '10px',
                                                },
                                                '& .MuiSvgIcon-root': {
                                                    display: 'none'
                                                },
                                                '& .MuiSvgIcon-root[data-testid="KeyboardArrowDownOutlinedIcon"]': {
                                                    display: 'block'
                                                },
                                                '& input': {
                                                    color: "#0065D7",

                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#001B58',
                                                },
                                            }
                                        }}
                                        InputProps={{
                                            ...params.InputProps,
                                            startAdornment: (<InputAdornment position="end">  <KeyboardArrowDownOutlined />

                                            </InputAdornment>),
                                            disableUnderline: true
                                        }}


                                    />
                                )}
                            />
                            <Typography sx={{ color: '#001B58', fontWeight: 'bold', width: screenSize < 900 ? '100%' : 'auto' }}>How Many <a style={{ textDecoration: 'none', color: "#0065D7" }}>Bollivars</a> you will receive?</Typography>
                        </Box>

                    </Box>



                    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                        {
                            screenSize > 900 && <TextField type="text" placeholder="Amount in Euros" sx={{
                                width: '47%',
                                '& .MuiOutlinedInput-root': {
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
                                }

                            }}
                                InputProps={{
                                    sx: {
                                        display: 'flex',
                                        flexDirection: 'row-reverse',
                                        alignItems: 'center',
                                        '& input': {
                                            textAlign: 'right', // Align text to the right
                                            flex: 1, // Ensure input takes up remaining space
                                        },
                                    },
                                }}
                            />
                        }


                        {screenSize > 900 && <SyncAltRounded sx={{ color: '#0065D7' }} />}

                        <TextField type="text" placeholder="Amount in Bollivars" sx={{
                            width: screenSize > 900 ? '47%' : '100%',
                            '& .MuiOutlinedInput-root': {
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
                            }
                        }} />

                    </Box>

                    <Box sx={{ width: '100%', display: 'flex', flexDirection: "column", alignItems: 'center', gap: '1rem' }}>
                        <button style={{ width: screenSize > 900 ? '50%' : '70%', padding: '15px 2px', border: 'none', background: '#0065D7', color: '#fff', borderRadius: '20px', cursor: 'pointer' }}>Transfer Now</button>
                        <Box sx={{ width: {xl:'16%', lg:'20%', md:'25%', sm:'35%', xs:'50%'}, background: '#e8f1fa', borderRadius: '5px', display: 'flex', flexDirection: "column", alignItems: 'center', padding: '1rem 0px' }} >
                            <Typography sx={{ fontWeight: 'bold', color: '#001B58', fontSize: '16px' }}>Current Rate</Typography>
                            <Typography sx={{ color: '#0065D7', fontWeight: 'bold', fontSize: '17px' }}>40.00 Bolivars</Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>

        </Box>
    )
}

export default ExchangeCalculator;