import { Box, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import Inprogress from "../../Components/Inprogress";
import SideNav from "./SideNav";
import { Mail, NotificationAdd, Notifications, Person, ReportOutlined } from "@mui/icons-material";
import Avatar from '@mui/material/Avatar';
import { Route, Routes, useNavigate } from "react-router-dom";
import Start from "./Start";
import WhatsApp from '../../Components/Assets/Whatsapp.png'
import Transaction from "./Trasaction";
import MyAccount from "./MyAccounts";
import History from "./History";
import AddBankAccount from "./AddBankAccount";
import IdentityVerification from "./IdentityVerification";
import EmailVerification from "./EmailVerification";
import NavBar from "../../Components/NavBar";

function Header({ screenHeight, setScreen }) {
    const navigate = useNavigate()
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

                <Box 
                onClick={()=>{
                    setScreen('myaccount')
                    navigate('/My_account')
                }}
                sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px', cursor:'pointer'}}>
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

function Dashboard({screenSize}) {
    const [screenHeight, setScreenHeight] = useState(window.innerHeight)
   
    const phoneNumber = '+923052908890'; // Replace with your phone number
    const message = ''; // Optional pre-filled message
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    const [screen, setScreen] = useState('start')


    return (
      screenSize > 900 ?
      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>


      <Box sx={{ width: { xl: '18%', lg: '21%', md: '24%' }, }}>
          <SideNav screenHeight={screenHeight} setScreen={setScreen} screen={screen} />
      </Box>

      <Box sx={{ width: { xl: "81.8%", lg: "78.8%", md: "76%" }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Header screenHeight={screenHeight} setScreen={setScreen} />
         
          <Routes>
              <Route element={<Start />} path="/User_Start" />
              <Route element={<Transaction screenHeight={screenHeight} />} path="/New_Transaction" />
              <Route element={<MyAccount screenHeight={screenHeight}  />} path="/My_Account" />
              <Route element={<History screenHeight={screenHeight}  />} path="/History" />
              <Route element={<AddBankAccount screenHeight={screenHeight} />} path="AddBankAccount" />
              <Route element={<IdentityVerification screenHeight={screenHeight} />} path="IdentityVerification" />
              <Route element={<EmailVerification screenHeight={screenHeight} />} path="EmailVerification" />
          </Routes>

      </Box>

      <Box sx={{  position: 'fixed', bottom: '3%', right: '3%',zIndex:9999 }}>
         <a href={whatsappLink} target="_blank" rel="noopener noreferrer"> <img src={WhatsApp} height={60} width={60} /> </a>
      </Box>
  </Box>
  :
  <Box sx={{width:'100%',}}>
    <NavBar screenHeight={screenHeight} />
    <Box sx={{width:{sm:'75%', xs:'86%'}, margin:'0 auto',height:screenHeight / 4, display:'flex', flexDirection:'column', justifyContent:'center', gap:'10px'}}>
        <Typography sx={{fontSize:'30px', fontWeight:'bold', color:'#001B58'}}>Oops!</Typography>

        <Typography sx={{fontSize:'14px', fontWeight:'500', color:'#001B58'}}>You will have to login on a desktop device to access your daahboard contents. <br /> Thanks!</Typography>
    </Box>
    <Box sx={{ width: '200px', height: '200px', position: 'fixed', top: '10%', left: '3%', backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.03',zIndex:-1 }}>
    </Box>
  </Box>
    )
}

export default Dashboard