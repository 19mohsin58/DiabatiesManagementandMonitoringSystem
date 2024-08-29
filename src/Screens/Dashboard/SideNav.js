import { Box, Typography } from "@mui/material";
import { useState } from "react";
import Logo from '../../Components/Assets/azul.png'
import { Link, useNavigate } from "react-router-dom";
import { AssessmentOutlined, ContentPasteSearch, CurrencyExchange, LogoutOutlined, SettingsOutlined, SupervisorAccountOutlined, Timeline } from "@mui/icons-material";
import currency from '../../Components/Assets/Currency.png'

function SideNav({ screen, setScreen, screenHeight }) {

    const [show, setShow] = useState(false)
    const navigate = useNavigate()

    return (
        <Box sx={{
            // boxShadow: '0px 2px 5px rgba(163, 163, 163, 0.5)'
            width: { xl: '18%', lg: '21%', md: '24%' },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            height: screenHeight, backgroundColor: '#fff', position: 'fixed', overflowY: 'auto',
            scrollbarWidth: 'tiny',
            scrollbarColor: '#c5c6c7',
            '&::-webkit-scrollbar': {
                width: '2px', /* Set the width of the scrollbar */
            },
            '&::-webkit-scrollbar-track': {
                background: '#c5c6c7', /* Set the background color of the scrollbar track */
            },
            '&::-webkit-scrollbar-thumb': {
                background: '#c5c6c7', /* Set the color of the scrollbar thumb */
            },
            '&::-webkit-scrollbar-thumb:hover': {
                background: '#c5c6c7', /* Set the color of the scrollbar thumb on hover */
            },

        }}>
            <Box sx={{ width: '100%', height: screenHeight / 6, display: 'flex', justifyContent: 'center', alignItems: 'center', }}>
                <img src={Logo} height={35} width={140} />
            </Box>

            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '5px' }}>
                <Link
                    to={'/User_Start'}
                    onClick={() => {
                        setScreen('start')
                    }}
                    style={{
                        color: screen === 'start' ? '#0065D7' : '#001B58',
                        textDecoration: 'none',
                        width: '70%',
                        background: screen === 'start' ? '#e8f1fa' : 'none',
                        display: 'flex',
                        gap: '10px',
                        padding: '7px 12px', borderRadius: '5px'
                    }}>
                    <Timeline sx={{
                        color: screen === 'start' ? '#0065D7' : '#001B58'
                    }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Inicio</Typography>
                </Link>


                <Link
                    onClick={() => {
                        setScreen('transaction')
                    }}
                    to={'/New_Transaction'}
                    style={{
                        color: screen === 'transaction' ? '#0065D7' : '#001B58',
                        textDecoration: 'none',
                        width: '70%',
                        display: 'flex',
                        gap: '10px',
                        padding: '7px 12px',
                        borderRadius: '5px',
                        background: screen === 'transaction' ? '#e8f1fa' : 'none',
                    }}>
                    <CurrencyExchange sx={{ color: screen === 'transaction' ? '#0065D7' : '#001B58', width: '.9em' }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Nueva Transaccion</Typography>
                </Link>


                <Link
                    to={'/History'}
                    onClick={() => {
                        setScreen('history')
                    }}
                    style={{
                        color: screen === 'history' ? '#0065D7' : '#001B58',
                        textDecoration: 'none',
                        width: '70%',
                        display: 'flex',
                        gap: '10px',
                        padding: '7px 12px',
                        borderRadius: '5px',
                        background: screen === 'history' ? '#e8f1fa' : 'none',
                    }}>
                    <ContentPasteSearch sx={{ color: screen === 'history' ? '#0065D7' : '#001B58', }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Historial</Typography>
                </Link>


                <Link
                    to={'/My_Account'}
                    onClick={() => {
                        setScreen('myaccount')
                    }}
                    style={{
                        color: screen === 'myaccount' ? '#0065D7' : '#001B58',
                        textDecoration: 'none',
                        width: '70%',
                        display: 'flex',
                        gap: '10px',
                        padding: '7px 12px',
                        borderRadius: '5px',
                        background: screen === 'myaccount' ? '#e8f1fa' : 'none',
                    }}>
                    <SupervisorAccountOutlined sx={{ color: screen === 'myaccount' ? '#0065D7' : '#001B58', }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Mis cuentas</Typography>
                </Link>

                <Link
                    to={'/WhoWeAre'}
                    onClick={() => {
                        setScreen('reports')
                    }}
                    style={{
                        color: screen === 'reports' ? '#0065D7' : '#001B58',
                        textDecoration: 'none',
                        width: '70%',
                        display: 'flex',
                        gap: '5px',
                        padding: '7px 12px',
                        borderRadius: '5px',
                        background: screen === 'reports' ? '#e8f1fa' : 'none',
                    }}>
                    <AssessmentOutlined sx={{ color: screen === 'reports' ? '#0065D7' : '#001B58', }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Reporte Personalizado</Typography>
                </Link>

                <Link
                    to={'/WhoWeAre'}
                    onClick={() => {
                        setScreen('settings')
                    }}
                    style={{
                        color: screen === 'settings' ? '#0065D7' : '#001B58',
                        textDecoration: 'none',
                        width: '70%',
                        display: 'flex',
                        gap: '10px',
                        padding: '7px 12px',
                        borderRadius: '5px',
                        background: screen === 'settings' ? '#e8f1fa' : 'none',
                    }}>
                    <SettingsOutlined sx={{ color: screen === 'settings' ? '#0065D7' : '#001B58', }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Ajustes</Typography>
                </Link>

                <Link to={'/WhoWeAre'} style={{ color: '#001B58', textDecoration: 'none',width: '70%', display: 'flex', gap: '10px', padding: '7px 12px', borderRadius: '5px' }}>
                    <LogoutOutlined sx={{ color: '#001B58', transform: 'rotate(180deg)' }} />
                    <Typography sx={{ fontWeight: '600', fontSize: '14px' }}>Salir</Typography>
                </Link>
            </Box>

            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                <Box sx={{
                    width: 180,
                    height: 150,
                    background: '#e8f1fa',
                    borderRadius: '7px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    padding: '10px 2px',
                    justifyContent: 'space-between'
                }}>
                    <img src={currency} width={100} height={70} />
                    <p style={{ textAlign: 'center', fontSize: '9px', fontFamily: 'sans-serif', color: 'GrayText' }}>Let's start<br />exchanging currencies!</p>
                    <button onClick={() => {
                        navigate('/AddBankAccount')
                    }} style={{ background: '#0065D7', color: '#fff', border: 'none', borderRadius: '20px', padding: '10px', width: '70%', cursor: 'pointer' }}>Get Started</button>
                </Box>
            </Box>
        </Box>
    )
}


export default SideNav;