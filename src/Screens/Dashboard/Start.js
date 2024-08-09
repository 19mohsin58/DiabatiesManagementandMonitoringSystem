import { Box, Button, Container, Grid, Typography } from "@mui/material";
import React, { useState } from "react";
import Inprogress from "../../Components/Inprogress";
import SideNav from "./SideNav";
import { Mail, NotificationAdd, Notifications, Person, ReportOutlined } from "@mui/icons-material";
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
import { useNavigate } from "react-router-dom";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const LineChart = () => {
    const data = {
        labels: ['10am', '11am', '12am', '01am', '02am', '03am', '04am', '05am'],
        datasets: [
            {
                label: 'Sales',
                data: [40, 60, 30, 50, 40, 70, 50, 80],
                borderColor: '#0065D7',
                backgroundColor: 'rgba(0, 0, 255, 0.1)',
                borderWidth: 2,
                pointBackgroundColor: 'white',
                pointBorderColor: '#001B58',
                pointHoverBackgroundColor: '#f5c158',
                pointHoverBorderColor: '#f5c158',
                pointRadius: 6,
                pointHoverRadius: 8
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                enabled: true,
                callbacks: {
                    label: (context) => `Sales ${context.raw}`
                },
                backgroundColor: '#f5c158',
                titleColor: 'black',
                bodyColor: 'black'
            }
        },
        scales: {
            y: {
                min: 0,
                max: 100
            }
        }
    };

    return <Line data={data} options={options} />;
};

export {LineChart}

function Start() {
    const navigate = useNavigate()

    return (
        <Box sx={{ width: '94.5%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', }}>
            <Box sx={{
                width: "45%",
                padding: '1.3rem 1rem',
                background: '#faedbb',
                borderRadius: '5px',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
                marginTop: "1.5rem"
            }}>

                <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <ReportOutlined sx={{
                        width: 35,
                        height: 35,
                        color: '#f79b4f'
                    }} />
                    <Typography sx={{
                        color: '#001B58',
                        fontSize: '18px',
                        fontWeight: '600'
                    }}>Please, Verify your email address.</Typography>
                </Box>
                <Typography sx={{ color: 'GrayText', fontSize: '13px' }}>
                    To start using the Services of Cococambios, you first need to verify your provided email address. A code was sent to your email
                    address when you registered with us you will have to provide us that code. If you have not recived this code, then you can simply request for another one during the verification process.
                </Typography>
                <button 
                  onClick={()=>{
                    navigate('/EmailVerification')
                }}
                style={{ background: '#f5c158', border: 'none', padding: '10px 15px', color: "#001B58", width: '20%', borderRadius: '20px', fontWeight: '600', cursor: 'pointer' }} >Verify</button>
            </Box>
            <Box sx={{
                width: "45%",
                padding: '1.3rem 1rem',
                background: '#E6F1FF',
                borderRadius: '5px',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
                marginTop: "1.5rem"
            }}>

                <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <ReportOutlined sx={{
                        width: 35,
                        height: 35,
                        color: '#0065D7'
                    }} />
                    <Typography sx={{
                        color: '#001B58',
                        fontSize: '18px',
                        fontWeight: '600'
                    }}>Please, Verify your Identity.</Typography>
                </Box>
                <Typography sx={{ color: 'GrayText', fontSize: '13px' }}>
                    To start using the Services of Cococambios, you first need to verify your Identity. A code was sent to your email
                    address when you registered with us you will have to provide us that code. If you have not recived this code, then you can simply request for another one during the verification process.
                </Typography>
                <button
                onClick={()=>{
                    navigate('/IdentityVerification')
                }}
                style={{ background: '#0065D7', border: 'none', padding: '10px 15px', color: "#fff", width: '20%', borderRadius: '20px', fontWeight: '600', cursor: 'pointer' }} >Verify</button>
            </Box>
            <Box sx={{
                width: "45%",
                padding: '1.3rem 1rem',
                background: '#fff',
                borderRadius: '5px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                marginTop: "1.5rem"
            }}>
                <Box sx={{ width: '100%' }}>
                    <Typography sx={{
                        fontSize: '18px',
                        color: '#637082',
                        fontWeight: "600"
                    }}>Exchange Rate History</Typography>
                </Box>
                <LineChart />
            </Box>


            <Box sx={{
                width: {xl:'47.2%', lg:'48%', md:'48%'}, marginTop: "1.5rem", display: 'flex',
                flexDirection: 'column',
                gap: '15px',
            }}>

                <Box sx={{ backgroundColor: '#FFF', padding: '16px', borderRadius: '8px', display: 'flex', alignItems: 'center',  }}>
                    <Box sx={{ width: '50%' }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#001B58' }}>Current Rate</Typography>
                        <Typography sx={{ color: '#0065D7', fontWeight: 'bold', }}>5 Euros</Typography>
                    </Box>


                    <Box sx={{ width: '50%', borderLeft: '1px solid gray', paddingLeft: "20px" }} >
                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#001B58' }}>Current Rate</Typography>
                        <Typography sx={{ color: '#0065D7', fontWeight: 'bold' }}>40.00 Bolivars</Typography>
                    </Box>

                </Box>

                <Box sx={{
                    backgroundColor: '#E6F1FF', padding: '16px', borderRadius: '8px', display: 'flex',
                    flexDirection: 'column',
                    gap: '15px',
                    // justifyContent:'center',
                    // height:'100%',
                }}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#001B58', }}>Update your profile picture.</Typography>
                    <Typography sx={{ color: 'GrayText', fontSize: '13px' }}>
                        Update your profile picture, before you start using Cococambios. Because this will help us in the verification process.
                    </Typography>
                    <button style={{ backgroundColor: '#0065D7', color: '#fff', padding: '12px 24px', borderRadius: '24px', border:'none', width:'60%', cursor:'pointer' }}>
                        Update Profile Picture
                    </button>
                </Box>

            </Box>
        </Box>
    )
}

export default Start;