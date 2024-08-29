import { Autocomplete, Box, Button, Container, Grid, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import Inprogress from "../../Components/Inprogress";
import SideNav from "./SideNav";
import { Mail, NotificationAdd, Notifications, Person, ReportOutlined, SyncAltRounded } from "@mui/icons-material";
import Avatar from '@mui/material/Avatar';

import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import { LineChart } from "./Start";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);


function Transaction() {
    return (
        <Box sx={{ width: '94.5%', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem', marginBottom: '1rem' }}>
            <Box sx={{ width: '97%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem 1rem', borderRadius: '7px' }}>
                <Typography sx={{
                    fontSize: '18px',
                    color: '#637082',
                    fontWeight: "600"
                }}>Exchange Rate History</Typography>
                <LineChart />
            </Box>

            <Box sx={{ width: '97%', background: '#fff', display: 'flex', flexDirection: 'row', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between' }}>
                <Box sx={{ width: '34%', position: 'relative', marginLeft: '1.5rem', }}>
                    <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bolder' }}>Cambia tu</Typography>
                    <Typography sx={{ color: '#0065D7', fontSize: '30px', fontWeight: 'bolder' }}>Dinero</Typography>
                    <Typography sx={{ color: 'GrayText', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>
                    <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: '1%', left: '0%', backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 999 }}>
                    </Box>
                </Box>

                <Box sx={{ width: '60%', display: 'flex', flexDirection: "column", gap: '1rem' }}>
                    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                        <Box sx={{ width: '50%' }}>
                            <Autocomplete
                                id="company"
                                options={['Euoros', 'Dollars',]}
                                value={'Euoros'}
                                includeInputInList
                                // freeSolo

                                // onChange={(e, value) => {
                                //   setFormData({
                                //     ...formData,
                                //     person: value || '',
                                //   });
                                // }}
                                getOptionLabel={(option) => option}
                                style={{ width: '70%', }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        variant="outlined"
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                height: "60px",
                                                '& fieldset': {
                                                    borderWidth: '1px',
                                                    borderRadius: '10px',
                                                },
                                                '& input': {
                                                    color: "#0065D7"
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#001B58',
                                                },
                                            }
                                        }}

                                    // color="secondary"
                                    // sx={{
                                    //   '& .MuiOutlinedInput-root': {
                                    //     '& fieldset': {
                                    //       borderColor: 'white',
                                    //     },
                                    //     '&:hover fieldset': {
                                    //       borderColor: '#711FFF',
                                    //     },
                                    //     '&.Mui-focused fieldset': {
                                    //       borderColor: '#5A0BDF',
                                    //     },

                                    //     '&.Mui-error fieldset': {
                                    //       borderColor: 'red',
                                    //     },
                                    //   },
                                    //   '& .MuiFormLabel-root': {
                                    //     color: '#03071e66',
                                    //   },
                                    //   '& .MuiFormLabel-root.Mui-focused': {
                                    //     color: '#5A0BDF',
                                    //   },
                                    //   '& .MuiFormLabel-root.Mui-error': {
                                    //     color: 'red',
                                    //   },
                                    // }}

                                    // onChange={(e) =>
                                    //   setFormData({
                                    //     ...formData,
                                    //     company: e.target.value,
                                    //   })
                                    // }
                                    />
                                )}
                            />
                        </Box>
                        <Box sx={{ width: '50%' }}>
                            <Autocomplete
                                id="company"
                                options={['Bolivars', 'Dollars',]}
                                value={'Bolivars'}
                                includeInputInList
                                // freeSolo

                                // onChange={(e, value) => {
                                //   setFormData({
                                //     ...formData,
                                //     person: value || '',
                                //   });
                                // }}
                                getOptionLabel={(option) => option}
                                style={{ width: '70%', }}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        variant="outlined"
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                height: "60px",
                                                '& fieldset': {
                                                    borderWidth: '1px',
                                                    borderRadius: '10px',
                                                },
                                                '& input': {
                                                    color: "#0065D7"
                                                },
                                                '&.Mui-focused fieldset': {
                                                    borderColor: '#001B58',
                                                },
                                            }
                                        }}

                                    // color="secondary"
                                    // sx={{
                                    //   '& .MuiOutlinedInput-root': {
                                    //     '& fieldset': {
                                    //       borderColor: 'white',
                                    //     },
                                    //     '&:hover fieldset': {
                                    //       borderColor: '#711FFF',
                                    //     },
                                    //     '&.Mui-focused fieldset': {
                                    //       borderColor: '#5A0BDF',
                                    //     },

                                    //     '&.Mui-error fieldset': {
                                    //       borderColor: 'red',
                                    //     },
                                    //   },
                                    //   '& .MuiFormLabel-root': {
                                    //     color: '#03071e66',
                                    //   },
                                    //   '& .MuiFormLabel-root.Mui-focused': {
                                    //     color: '#5A0BDF',
                                    //   },
                                    //   '& .MuiFormLabel-root.Mui-error': {
                                    //     color: 'red',
                                    //   },
                                    // }}

                                    // onChange={(e) =>
                                    //   setFormData({
                                    //     ...formData,
                                    //     company: e.target.value,
                                    //   })
                                    // }
                                    />
                                )}
                            />
                        </Box>
                    </Box>

                    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                        <Typography sx={{ color: '#001B58' }}>¿Cuántos <a style={{ textDecoration: 'none', color: "#0065D7" }}>Euros</a> quieren cambiar?</Typography>
                        <SyncAltRounded sx={{ color: '#0065D7' }} />
                        <Typography sx={{ color: '#001B58' }}>¿Cuántos <a style={{ textDecoration: 'none', color: "#0065D7" }}>Bollivars</a> quieres cambiar?</Typography>
                    </Box>

                    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                        <Box sx={{ width: '50%' }}>
                            <TextField type="number" placeholder="Amount in Euros" sx={{
                                width: '90%',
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
                        <Box sx={{ width: '50%' }}>
                            <TextField type="number" placeholder="Amount in Bollivars" sx={{
                                width: '90%',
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
                    </Box>

                    <Box sx={{width:'100%', }}>
                            <button style={{width:'50%', padding:'15px 2px', border:'none', background:'#0065D7', color:'#fff', borderRadius:'20px', cursor:'pointer'}}>Transferir Ahora</button>
                    </Box>
                </Box>
            </Box>

        </Box>
    )
}

export default Transaction;