import { Box, Button, Container, Grid, Typography } from "@mui/material";
import React, { useState } from "react";
import Inprogress from "../../Components/Inprogress";
import SideNav from "./SideNav";
import { DriveFileRenameOutlineOutlined, Mail, NotificationAdd, Notifications, Person, ReportOutlined, SimCardDownloadOutlined } from "@mui/icons-material";
import Avatar from '@mui/material/Avatar';
import { useNavigate } from "react-router-dom";


function MyAccount({ setScreen }) {

    const navigate = useNavigate()

    return (
        <Box sx={{
            width: '94.5%',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            marginTop: "1.5rem",
            marginBottom: "1rem"
        }}>


            <Box sx={{
                width: '97%',
                background: '#fff',
                borderRadius: '7px',
                padding: '1rem 1rem',

            }}>
                <Box

                    sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <Avatar sx={{
                        width: '65px', height: '65px', background: '#facc4d', '& .MuiSvgIcon-root': {
                            color: '#0065D7'
                        }
                    }} />

                    <Box>
                        <Typography sx={{ color: '#001B58', fontSize: '18px', fontWeight: '600' }}>Martin G.</Typography>
                        <Typography sx={{ color: '#c0c0c0', fontSize: '15px' }}>Personal Account</Typography>
                    </Box>
                </Box>
            </Box>

            <Box sx={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",

            }}>

                <Box sx={{ width: '29%', background: "#fff", borderRadius: "7px", display: 'flex', flexDirection: 'column', padding: '1rem 1rem', gap: '1rem' }}>
                    <Box sx={{ width: '100%', display: 'flex', alignItems: "center", justifyContent: 'space-between', borderBottom: '1.2px solid #c0c0c0', paddingBottom: '1rem' }}>
                        <Typography sx={{ color: "#001B58", fontWeight: 'bold', fontSize: '17px' }}>Información Personal</Typography>
                        <DriveFileRenameOutlineOutlined sx={{ color: "#001B58", }} />
                    </Box>

                    <Box sx={{
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '3px'
                    }}>
                        <Typography sx={{ color: '#c0c0c0' }}>Nombre</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>Martin</Typography>
                        <Typography sx={{ color: '#c0c0c0' }}>Apellido</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>Gosman</Typography>
                        <Typography sx={{ color: '#c0c0c0' }}>Documento de Identidad</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>98755421</Typography>
                        <Typography sx={{ color: '#c0c0c0' }}>Fecha de Nacimiento</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>July, 18th 1999</Typography>
                        <Typography sx={{ color: '#c0c0c0' }}>País</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>Estonia</Typography>
                    </Box>
                </Box>

                <Box sx={{ width: '29%', background: "#fff", borderRadius: "7px", display: 'flex', flexDirection: 'column', padding: '1rem 1rem', gap: '1rem' }}>
                    <Box sx={{ width: '100%', display: 'flex', alignItems: "center", justifyContent: 'space-between', borderBottom: '1.2px solid #c0c0c0', paddingBottom: '1rem' }}>
                        <Typography sx={{ color: "#001B58", fontWeight: 'bold', fontSize: '17px' }}>Dirección</Typography>
                        <DriveFileRenameOutlineOutlined sx={{ color: "#001B58", }} />
                    </Box>

                    <Box sx={{
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '3px'
                    }}>
                        <Typography sx={{ color: '#c0c0c0' }}>País</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>Estonia</Typography>
                        <Typography sx={{ color: '#c0c0c0' }}>Ciudad</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>Paju, Kurdla</Typography>
                        <Typography sx={{ color: '#c0c0c0' }}>Calle #</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>20th Bake Street</Typography>
                        <Typography sx={{ color: '#c0c0c0' }}>Piso</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>51st Floor</Typography>
                        <Typography sx={{ color: '#c0c0c0' }}>Código Postal</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>94415</Typography>
                    </Box>
                </Box>

                <Box sx={{ width: '29%',display: 'flex', flexDirection: 'column',justifyContent:'space-between'   }}>
                 <Box sx={{ background: "#fff",width:'90%',display: 'flex', flexDirection: 'column', padding: '1rem 1rem', gap: '1rem',borderRadius: "7px",}}>
                 <Box sx={{ width: '100%', display: 'flex', alignItems: "center", justifyContent: 'space-between', borderBottom: '1.2px solid #c0c0c0', paddingBottom: '1rem' }}>
                        <Typography sx={{ color: "#001B58", fontWeight: 'bold', fontSize: '17px' }}>Información de Contacto</Typography>
                        <DriveFileRenameOutlineOutlined sx={{ color: "#001B58", }} />
                    </Box>

                    <Box sx={{
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '3px'
                    }}>
                        <Typography sx={{ color: '#c0c0c0' }}>Correo</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>martingosman21@gmail.com</Typography>
                        <Typography sx={{ color: '#c0c0c0' }}>Número de Teléfono</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>244152668</Typography>
                        <Typography sx={{ color: '#c0c0c0' }}>Contraseña</Typography>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>********</Typography>
                    </Box>
                 </Box>

                 <Box sx={{ background: "#fff",width:'90%',display: 'flex', flexDirection: 'column', padding: '1rem 1rem',alignItems:'center' ,borderRadius: "7px",}}>
                    <button style={{background:'#eb5050', border:'none',  borderRadius:'25px', color:'#fff', fontWeight:'bold', fontSize:'16px', padding:'1rem 1.5rem', cursor:'pointer'}}>Eliminar mi Cuenta</button>
                 </Box>
                </Box>

            </Box>

            <Box sx={{
                width: '97%',
                background: '#fff',
                borderRadius: '7px',
                padding: '1rem 1rem',

            }}>
                <Box sx={{ width: '100%', display: 'flex', alignItems: "center", justifyContent: 'space-between', borderBottom: '1.2px solid #c0c0c0', paddingBottom: '1rem' }}>
                    <Typography sx={{ color: "#001B58", fontWeight: 'bold', fontSize: '17px' }}>Detalles Transacciones</Typography>
                    <SimCardDownloadOutlined sx={{ color: "#001B58", }} />
                </Box>

                <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}>
                    <Box sx={{ width: '30%', borderRight: '1px solid #c0c0c0', padding: '0rem 1rem', marginTop: '1rem' }}>
                        <Typography sx={{ color: '#c0c0c0' }}>Transactions</Typography>
                        <Box sx={{ width: '100%', display: 'flex', justifyContent: "space-between" }}>
                            <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>Robert</Typography>
                            <Typography sx={{ color: '#0065D7', fontWeight: 'bold', }}>$234</Typography>
                        </Box>
                    </Box>

                    <Box sx={{ width: '30%', borderRight: '1px solid #c0c0c0', padding: '0rem 1rem', marginTop: '1rem' }}>
                        <Typography sx={{ color: '#c0c0c0' }}>Bank Accounts</Typography>
                        <Box sx={{ width: '100%', display: 'flex', justifyContent: "space-between" }}>
                            <Typography sx={{ color: '#001B58', fontWeight: 'bold', }}>US State Bank</Typography>
                            <Typography sx={{ color: '#0065D7', fontWeight: 'bold', }}>#324152674</Typography>
                        </Box>
                    </Box>

                    <Box sx={{ width: '30%', padding: '0rem 1rem', marginTop: '1rem' }}>
                        <Typography sx={{ color: '#c0c0c0' }}>Total Transferred Amount</Typography>
                        <Box sx={{ width: '100%', display: 'flex', justifyContent: "space-between" }}>

                            <Typography sx={{ color: '#0065D7', fontWeight: 'bold', }}>$23,321</Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}

export default MyAccount;