import { Box, Typography } from "@mui/material";
import React from "react";
// Placeholder for a generic QR code image (used to scan a support link, perhaps)
import QRCODE from '../Components/Assets/QR_Code.png' 
import { WhatsApp, MailOutline, AccessTime } from "@mui/icons-material"; // Added relevant icons for concept

const NeedHelp = ({ screenHeight, screenSize }) =>{
    console.log(screenSize, 'screen size')
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            {/* Decorative Element */}
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '-3%', lg: '-3%', md: '-3%', sm: '0%', xs: '0%' }, left: { xl: '6%', lg: '6%', md: '6%', sm: '3%', xs: '3%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', gap: '1.5rem' }}>
                <Box sx={{ width: screenSize > 900 ?  '50%' :'100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Box>
                        {/* Title Updated */}
                        <Typography sx={{ color: '#001B58', fontSize: '35px', fontWeight: 'bold' }}>Need Support?</Typography>
                        <Typography sx={{ color: '#0065D7', fontSize: {xl:'30px', lg:'30px',md:'30px', sm:'30px', xs:'25px'}, fontWeight: 'bold' }}>Contact Us!</Typography>
                    </Box>
                    {/* Description Updated */}
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>For assistance with data logging, technical issues, or platform usage, reach out to our support team.</Typography>
                </Box>

                <Box sx={{ width: '100%', display: 'flex', flexDirection: screenSize > 900 ? 'row' : 'column', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: '1rem', cursor: 'pointer', gap:screenSize < 900 && '1rem' }}>
                    
                    {/* Column 1: WhatsApp and Weekday Hours */}
                    <Box sx={{ width:  screenSize > 900 ? '30%' :'100%', display: 'flex', flexDirection: 'column', gap: '.2rem', justifyContent:"space-between" }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
                            <Typography sx={{ color: '#001B58', fontSize: '28px',fontWeight:'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><WhatsApp sx={{ fontSize: '30px', color: '#0065D7' }} /> WhatsApp Support</Typography>
                            {/* Updated Phone Number 1 */}
                            <Typography sx={{ color: '#0065D7', fontSize:  {xl:'25px', lg:'25px',md:'25px', sm:'25px', xs:'20px'},fontWeight:'bold' }}>+92 302 972 1457</Typography>
                            {/* Removed second phone number to simplify */}
                            {/* <Typography sx={{ color: '#0065D7', fontSize: {xl:'25px', lg:'25px',md:'25px', sm:'25px', xs:'20px'}, fontWeight:'bold'}}>+1 (437) 422 1264</Typography> */} 
                        </Box>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
                            <Typography sx={{ color: '#001B58', fontSize: '28px',fontWeight:'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><AccessTime sx={{ fontSize: '30px', color: '#0065D7' }} /> Weekday Hours</Typography>
                            <Typography sx={{ color: '#0065D7', fontSize: {xl:'25px', lg:'25px',md:'25px', sm:'25px', xs:'20px'},fontWeight:'bold' }}>9:00 AM - 6:00 PM PST</Typography> {/* Timezone adjusted for tech support */}
                        </Box>
                    </Box>
                    
                    {/* Column 2: Email and Weekend Hours */}
                    <Box sx={{  width:  screenSize > 900 ? '30%' :'100%',display: 'flex', flexDirection: 'column', gap: '.2rem', justifyContent:"space-between" }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
                            <Typography sx={{ color: '#001B58', fontSize: '28px',fontWeight:'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><MailOutline sx={{ fontSize: '30px', color: '#0065D7' }} /> Email Support</Typography>
                            {/* Updated Email Address */}
                            <Typography sx={{ color: '#0065D7', fontSize:{xl:'25px', lg:'25px',md:'25px', sm:'25px', xs:'20px'},fontWeight:'bold' }}>info@ddms.com</Typography>
                        </Box>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
                            <Typography sx={{ color: '#001B58', fontSize: '28px',fontWeight:'bold', display: 'flex', alignItems: 'center', gap: '8px' }}><AccessTime sx={{ fontSize: '30px', color: '#0065D7' }} /> Saturday Hours</Typography>
                            <Typography sx={{ color: '#0065D7', fontSize: {xl:'25px', lg:'25px',md:'25px', sm:'25px', xs:'20px'},fontWeight:'bold', }}>10:00 AM - 4:00 PM PST </Typography>
                        </Box>
                    </Box>

                    {/* Column 3: QR Code/Visual */}
                    <Box sx={{ width:  screenSize > 900 ? '30%' :'100%',textAlign:screenSize < 900 && 'center', marginTop:'1rem'}}>
                        {/* Assuming the QR code links to the app download or contact page */}
                        <img 
                            src={QRCODE} 
                            width={screenSize > 900 ? '300px' : '280px'} 
                            height={screenSize > 900 ? '300px' : '280px'} 
                            alt="QR Code for DMMS Support or App Download"
                            style={{textAlign:screenSize < 900 && 'center'}} 
                        />
                    </Box>
                </Box>

            </Box>

        </Box>
    )
}

export default NeedHelp