import { Box, Typography } from "@mui/material";
import React from "react";

function AboutUs({ screenHeight }) {
    const array = [
        {
            title:'Conectando Familias',
            desc:'Acortamos distancias para acercarte a los tuyos. Con Coco Cambios, conecta con tu familia al instante.'
        },
        {
            title:'Seguridad y Confianza',
            desc:'Tu dinero en buenas manos. Coco Cambios, donde la seguridad y la confianza son nuestra prioridad.'
        },
        {
            title:'Las Mejores Tasas',
            desc:'Maximiza cada envío con las mejores tasas del mercado.'
        },
        {
            title:'Servicio en diferentes idiomas',
            desc:'Hablamos tu idioma, entendemos tus necesidades. Coco Cambios, servicio personalizado en cada lengua.'
        },
    ]
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: {xl:'-7%', lg:'-7%', md:'-7%', sm:'0%', xs:'0%'}, left: {xl:'6%', lg:'6%', md:'6%', sm:'3%', xs:'3%'}, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', alignItems: 'center', gap: '1.5rem' }}>
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bold' }}>Nosotros us </Typography>

                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch</Typography>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch</Typography>
                </Box>

                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', flexWrap: 'wrap',justifyContent:'space-between', marginTop:'1rem', cursor:'pointer' }}>
                    {
                        array.map((item, index) => {
                            return (
                                <Box sx={{ width: {xl:'20%',lg:'20%', md:'40%', sm:'40%', xs:'100%'}, display: 'flex', flexDirection: 'column', gap: '0.7rem', padding: '1rem 1rem', border: index === 1 ?  '2px solid #0065D7' : '1px solid #dbdbdb', background: index === 1 ?  '#e8f1fa' : '#fbfbfb', borderRadius: '8px', marginTop:'1rem' }}>
                                    <Box sx={{ width: '60px', height: '60px', backgroundColor: '#858585', borderRadius: '50%', opacity: '0.25', }} />
                                    <Typography sx={{ color: index === 1 ?  '#0065D7' :'#001B58', fontSize: { xl: '19px', lg: '18.5px', md: '19px', sm: '19px', xs: '19px' }, fontWeight: '550' }} key={index}>{item.title}</Typography>
                                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '13px', md: '13.5px', sm: '14px', xs: '14px' }, textAlign: 'inherit' }}>{item.desc}.</Typography>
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