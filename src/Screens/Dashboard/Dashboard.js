import { Box, Typography } from "@mui/material";
import React, { useState } from "react";
import Inprogress from "../../Components/Inprogress";
import SideNav from "./SideNav";
import { Mail, NotificationAdd, Notifications, Person, ReportOutlined } from "@mui/icons-material";
import Avatar from '@mui/material/Avatar';

function Header({ screenHeight }) {
    return (
        <Box sx={{
            width: '100%',
            background: "#fff",
            height: screenHeight / 6,
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-end'
        }}>
            <Box sx={{ margin: '.7rem 1.8rem' }}>
                <Typography sx={{ color: '#001B58', fontSize: '28px', fontWeight: '600' }}>Hi 👋 {`Martin Gosman.`}</Typography>
                <Typography sx={{ color: '#c0c0c0', fontSize: '13px' }}>Let's get started with setting up your dashboard.</Typography>
            </Box>


            <Box sx={{ display: "flex", gap: '1rem', margin: '1.8rem 1.8rem', alignItems: 'center' }}>
                <Mail sx={{ color: '#c0c0c0' }} />
                <Notifications sx={{ color: '#c0c0c0' }} />

                <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                    <Avatar sx={{
                        width: '40px', height: '40px', background: '#facc4d', '& .MuiSvgIcon-root': {
                            color: '#0065D7'
                        }
                    }} />

                    <Box>
                        <Typography sx={{ color: '#001B58', fontSize: '15px', fontWeight: '600' }}>Martin G.</Typography>
                        <Typography sx={{ color: '#c0c0c0', fontSize: '13px' }}>Personal Account</Typography>
                    </Box>
                </Box>

            </Box>
        </Box>
    )
}

function Dashboard() {
    const [screenHeight, setScreenHeight] = useState(window.innerHeight)
    return (
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>


            <Box sx={{ width: { xl: '18%', lg: '21%', md: '24%' }, }}>
                <SideNav screenHeight={screenHeight} />
            </Box>

            <Box sx={{ width: { xl: "81.8%", lg: "78.8%", md: "76%" }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Header screenHeight={screenHeight} />

                <Box sx={{ width: '94.5%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: "1.5rem" }}>
                    <Box sx={{
                        width: "45%",
                        padding: '1.3rem 1rem',
                        background: '#faedbb',
                        borderRadius: '5px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '15px'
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
                        <button style={{background:'#f5c158', border:'none', padding:'10px 15px', color:"#001B58", width:'20%', borderRadius:'20px', fontWeight:'600', cursor:'pointer'}} >Verify</button>
                    </Box>
                    <Box sx={{
                        width: "45%",
                        padding: '1.3rem 1rem',
                        background: '#e8f1fa',
                        borderRadius: '5px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '15px'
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
                        <button style={{background:'#0065D7', border:'none', padding:'10px 15px', color:"#fff", width:'20%', borderRadius:'20px', fontWeight:'600', cursor:'pointer'}} >Verify</button>
                    </Box>
                    <Box sx={{ width: "45%", padding: '1rem 1rem' }}>
                        Box 3
                    </Box>
                    <Box sx={{ width: "45%", padding: '1rem 1rem' }}>
                        Box 4
                    </Box>
                </Box>
            </Box>


        </Box>
    )
}

export default Dashboard