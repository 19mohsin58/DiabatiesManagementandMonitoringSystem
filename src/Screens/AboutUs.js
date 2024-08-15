import { Box, Typography } from "@mui/material";
import React from "react";

function AboutUs({ screenHeight }) {
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: '-7%', left: '6%', backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', alignItems: 'center', gap: '1.5rem' }}>
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bold' }}>About us </Typography>

                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch</Typography>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch</Typography>
                </Box>

                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap',justifyContent:'space-between', marginTop:'1rem', cursor:'pointer' }}>
                    {
                        ['Connecting Families', 'Trust & Security', 'Better Rates', 'Service in Different Languages'].map((item, index) => {
                            return (
                                <Box sx={{ width: '20%', display: 'flex', flexDirection: 'column', gap: '0.7rem', padding: '1rem 1rem', border: index === 1 ?  '2px solid #0065D7' : '1px solid #dbdbdb', background: index === 1 ?  '#e8f1fa' : '#fbfbfb', borderRadius: '8px', marginTop:'1rem' }}>
                                    <Box sx={{ width: '60px', height: '60px', backgroundColor: '#858585', borderRadius: '50%', opacity: '0.25', }} />
                                    <Typography sx={{ color: index === 1 ?  '#0065D7' :'#001B58', fontSize: { xl: '18px', lg: '18px', md: '16.5px', sm: '16px', xs: '16px' }, fontWeight: '550' }} key={index}>{item}</Typography>
                                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '13px', md: '13.5px', sm: '14px', xs: '14px' }, textAlign: 'inherit' }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>
                                </Box>
                            )
                        })
                    }
                </Box>

            </Box>

        </Box>
    )
}

export default AboutUs