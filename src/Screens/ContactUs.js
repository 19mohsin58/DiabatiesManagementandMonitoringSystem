import { Box, TextField, Typography } from "@mui/material";
import React from "react";
import Contact from '../Components/Assets/Contact.png'
import { useNavigate } from "react-router-dom";

function ContactUs({ screenHeight, screenSize }) {
    const navigate = useNavigate()
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '-7%', lg: '-7%', md: '-7%', sm: '0%', xs: '0%' }, left: { xl: '6%', lg: '6%', md: '6%', sm: '3%', xs: '3%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', gap: '1.5rem' }}>
                <Box sx={{ width: screenSize > 900 ? '50%' : '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Box>
                        <Typography sx={{ color: '#001B58', fontSize: { xl: '35px', lg: '35px', md: '35px', sm: '35px', xs: '28px' }, fontWeight: 'bold' }}>Let's <span style={{ color: '#0065D7' }}>Get in Touch</span></Typography>
                    </Box>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>
                </Box>

                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: "space-between", marginTop: '1rem' }} >
                    <Box sx={{ width: screenSize < 900 ? '100%' : '60%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                                Email
                            </Typography>
                            <TextField type="email" placeholder="example@email.com" sx={{ width: '100%' }} />
                        </Box>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                                Name
                            </Typography>
                            <TextField type="name" placeholder="Full Name" sx={{ width: '100%' }} />
                        </Box>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                                Message
                            </Typography>
                            <TextField type="name" placeholder="Write your Message Here" multiline rows={4} sx={{ width: '100%' }} />
                        </Box>
                    </Box>

                    {screenSize > 900 &&
                        <Box sx={{ width: '30%' }}>
                            <img src={Contact} width={'100%'} height={'auto'} style={{ maxHeight: '370px' }} />
                        </Box>
                    }
                </Box>
                <Box sx={{ width: screenSize < 900 ? '100%' : '60%' }}>
                    <button onClick={() => alert('Backend work is in process')} style={{ padding: '15px 0px', background: '#0065D7', color: '#fff', borderRadius: '40px', border: 'none', cursor: 'pointer', width: screenSize < 900 ? '100%' : '100%' }}>Get in Touch</button>
                </Box>
            </Box>
        </Box>
    )
}

export default ContactUs