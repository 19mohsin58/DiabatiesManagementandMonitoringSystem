import { Box, Typography } from "@mui/material";
import React from "react";
import QRCODE from '../Components/Assets/QR_Code.png'

const NeedHelp = ({ screenHeight, screenSize }) =>{
    console.log(screenSize, 'screen size')
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '-3%', lg: '-3%', md: '-3%', sm: '0%', xs: '0%' }, left: { xl: '6%', lg: '6%', md: '6%', sm: '3%', xs: '3%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', gap: '1.5rem' }}>
                <Box sx={{ width: screenSize > 900 ?  '50%' :'100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Box>
                        <Typography sx={{ color: '#001B58', fontSize: '35px', fontWeight: 'bold' }}>Need Help?</Typography>
                        <Typography sx={{ color: '#0065D7', fontSize: {xl:'30px', lg:'30px',md:'30px', sm:'30px', xs:'25px'}, fontWeight: 'bold' }}>Reach out to Support</Typography>
                    </Box>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>
                </Box>

                <Box sx={{ width: '100%', display: 'flex', flexDirection: screenSize > 900 ? 'row' : 'column', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: '1rem', cursor: 'pointer', gap:screenSize < 900 && '1rem' }}>
                    <Box sx={{ width:  screenSize > 900 ? '30%' :'100%', display: 'flex', flexDirection: 'column', gap: '.2rem', justifyContent:"space-between" }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
                            <Typography sx={{ color: '#001B58', fontSize: '28px',fontWeight:'bold' }}>WhatsApp</Typography>
                            <Typography sx={{ color: '#0065D7', fontSize:  {xl:'25px', lg:'25px',md:'25px', sm:'25px', xs:'20px'},fontWeight:'bold' }}>+34 610 53 41 99</Typography>
                            <Typography sx={{ color: '#0065D7', fontSize: {xl:'25px', lg:'25px',md:'25px', sm:'25px', xs:'20px'}, fontWeight:'bold'}}>+1 (437) 422 1264</Typography>
                        </Box>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
                            <Typography sx={{ color: '#001B58', fontSize: '28px',fontWeight:'bold', }}>Monday to Friday</Typography>
                            <Typography sx={{ color: '#0065D7', fontSize: {xl:'25px', lg:'25px',md:'25px', sm:'25px', xs:'20px'},fontWeight:'bold' }}>12:00 PM - 10:00 PM </Typography>
                        </Box>
                    </Box>
                    <Box sx={{  width:  screenSize > 900 ? '30%' :'100%',display: 'flex', flexDirection: 'column', gap: '.2rem', justifyContent:"space-between" }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
                            <Typography sx={{ color: '#001B58', fontSize: '28px',fontWeight:'bold' }}>Email</Typography>
                            <Typography sx={{ color: '#0065D7', fontSize:{xl:'25px', lg:'25px',md:'25px', sm:'25px', xs:'20px'},fontWeight:'bold' }}>info@cococambios.eu</Typography>
                        </Box>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
                            <Typography sx={{ color: '#001B58', fontSize: '28px',fontWeight:'bold' }}>Saturdays</Typography>
                            <Typography sx={{ color: '#0065D7', fontSize: {xl:'25px', lg:'25px',md:'25px', sm:'25px', xs:'20px'},fontWeight:'bold', }}>1:00 PM - 09:00 PM </Typography>
                        </Box>
                    </Box>

                    <Box sx={{ width:  screenSize > 900 ? '30%' :'100%',textAlign:screenSize < 900 && 'center', marginTop:'1rem'}}>
                        <img src={QRCODE} width={screenSize > 900 ? '300px' : '280px'} height={screenSize > 900 ? '300px' : '280px'} style={{textAlign:screenSize < 900 && 'center'}} />
                    </Box>
                </Box>

            </Box>

        </Box>
    )
}

export default NeedHelp