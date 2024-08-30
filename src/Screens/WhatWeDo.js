import { Autocomplete, Box, Button, Container, Grid, InputAdornment, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { ArrowDownwardOutlined, CheckCircle, KeyboardArrowDownOutlined, Mail, NotificationAdd, Notifications, Person, ReportOutlined, SyncAltRounded } from "@mui/icons-material";
import Avatar from '@mui/material/Avatar';
import { useNavigate } from "react-router-dom";




function WhatWeDo({ screenSize }) {
const navigate = useNavigate()
    const data = [{
        title: 'Nuestros Servicios',
        image: 'https://st2.depositphotos.com/1017228/8582/i/450/depositphotos_85828344-stock-photo-portrait-of-a-smiling-man.jpg',
        points: ['Cambio de divisas de Latinoamérica a Europa', 'Cambio de Euros a Dólares por transferencia', 'Venta de dólares', 'Cambio de Dolar a Euro']
    },
    {
        title: '¿Cómo Registratre?',
        image: 'https://i1.pickpik.com/photos/693/796/911/laptop-code-programming-computer-preview.jpg',
        points: ['Registrate en nuestra web.', 'Recibirás un código de verificación por correo.', 'Deberás tomar una foto de ti y tu documento para validar tu identidad', 'Carga tu ID al website.','Espera a que nuestro proceso de verificación autorice tu cuenta.', 'Una vez aprobado, podrás empezar a cambiuar con nosotros.']
    },
    {
        title: '¿Por qué Elegirnos?',
        image: 'https://images.pexels.com/photos/3779448/pexels-photo-3779448.jpeg',
        points: ['Te ofrecemos seguridad y confianza.', 'No cobramos comisiones!.', 'Tu dinero llega en poco minutos!.', 'Estamos a través de toda la Unión Europea.', 'Te ofrecemos las mejores tasas del mercado.']
    }
]

    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
             {/* <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '-3%', lg: '-3%', md: '-3%', sm: '0%', xs: '0%' }, left: { xl: '6%', lg: '6%', md: '6%', sm: '3%', xs: '3%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
             </Box> */}

            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', alignItems: 'center', gap: '1.5rem' }}>
                {/* <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
                    <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bolder' }}>What We Do</Typography>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>

                </Box> */}

                {
                    data.map((item, index) => {
                        return (
                            <Box sx={{ padding:index === 1 ? '2rem 0rem' : '2rem 0rem', background: index === 1 ? '#e8f1fa' : 'none', width:'100%'}}>
                               <Box sx={{width: '85%', display: 'flex', flexDirection:screenSize < 900 ? 'column' : ( index === 1 ? 'row-reverse' : 'row'), flexWrap: 'wrap', justifyContent: 'space-between' ,alignItems:'center', gap : screenSize < 900 && '2rem', margin:'0 auto'}}>
                               <Box sx={{ width: screenSize < 900 ? '100%':'49%', display: 'flex', flexDirection: 'column', gap: '1rem', }}>
                                    <Typography sx={{ color: '#001B58', fontSize: '25px', fontWeight: 'bold' }}>{item.title}</Typography>
                                    <Box sx={{ height: '2px', width: { xl: '30%', lg: '30%', md: '30%', sm: '30%', xs: '30%' }, background: '#0065D7', }}></Box>


                                    <Box sx={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', }}>

                                        {
                                            item.points.map((v, i) => {
                                                return <Box sx={{ display: 'flex', flexDirection: 'row', gap: '10px', alignItems:'center' }}><CheckCircle sx={{ color: '#0065D7' }} /> <Typography color={'#001B58'}>{v}</Typography></Box>
                                            })
                                            
                                        }
                                        {
                                            index === 1 && 
                                            <button onClick={()=> navigate('/Signup')} style={{ padding: '15px 0px', background: '#0065D7', color: '#fff', borderRadius: '40px', border: 'none', cursor: 'pointer', width:screenSize < 900 ? '60%' :'35%' }}>Open an Account</button>
                                        }
                                    </Box>
                                </Box>

                                <Box sx={{ width: screenSize < 900 ? '100%':'49%', textAlign: index === 1 ? 'left':'right' }}>
                                    <img src={item.image} width={index === 1 ?(screenSize < 900 ? '100%' :  '90%'):'100%'} style={{ borderRadius: '10px' }} />
                                </Box>
                                </Box>
                            </Box>
                        )
                    })
                }

            </Box>

        </Box>
    )
}

export default WhatWeDo;