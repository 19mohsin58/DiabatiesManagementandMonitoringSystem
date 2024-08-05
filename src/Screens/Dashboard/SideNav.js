import { Box, Typography } from "@mui/material";
import { useState } from "react";
import Logo from '../../Components/Assets/azul.png'
import { Link } from "react-router-dom";
import { AssessmentOutlined, ContentPasteSearch, CurrencyExchange, LogoutOutlined, SettingsOutlined, SupervisorAccountOutlined, Timeline } from "@mui/icons-material";
import currency from '../../Components/Assets/Currency.png'

function SideNav({ selected, screenHeight }) {

    const [show, setShow] = useState(false)


    return (
        <Box sx={{
            // boxShadow: '0px 2px 5px rgba(163, 163, 163, 0.5)'
            width: { xl: '18%', lg: '21%', md: '24%' },
            display:'flex',
            flexDirection:'column',
            justifyContent:'space-around',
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
                <Link to={'/'} style={{ color: '#0065D7', textDecoration: 'none', width:150, background:'#e8f1fa', display:'flex', gap:'10px', padding:'7px 12px', borderRadius:'5px' }}>
                    <Timeline sx={{color:'#0065D7'}} />
                    <Typography sx={{fontWeight:'600', fontSize:'14px'}}>Start</Typography>
                </Link>
                <Link to={'/WhoWeAre'} style={{ color: '#001B58', textDecoration: 'none',width:160,  display:'flex', gap:'10px', padding:'7px 12px', borderRadius:'5px'}}>
                    <CurrencyExchange sx={{color:'#001B58', width:'.9em'}} />
                    <Typography sx={{ fontWeight:'600',fontSize:'14px'}}>New Transaction</Typography>
                </Link>
                <Link to={'/WhoWeAre'} style={{ color: '#001B58', textDecoration: 'none',width:160,  display:'flex', gap:'10px', padding:'7px 12px', borderRadius:'5px'}}>
                    <ContentPasteSearch sx={{color:'#001B58',}} />
                    <Typography sx={{ fontWeight:'600',fontSize:'14px'}}>History</Typography>
                </Link>
                <Link to={'/WhoWeAre'} style={{ color: '#001B58', textDecoration: 'none',width:160,  display:'flex', gap:'10px', padding:'7px 12px', borderRadius:'5px'}}>
                    <SupervisorAccountOutlined sx={{color:'#001B58', }} />
                    <Typography sx={{ fontWeight:'600',fontSize:'14px'}}>My Accounts</Typography>
                </Link>

                <Link to={'/WhoWeAre'} style={{ color: '#001B58', textDecoration: 'none',width:160,  display:'flex', gap:'10px', padding:'7px 12px', borderRadius:'5px'}}>
                    <AssessmentOutlined sx={{color:'#001B58',}} />
                    <Typography sx={{ fontWeight:'600',fontSize:'14px'}}>Custom Reports</Typography>
                </Link>

                <Link to={'/WhoWeAre'} style={{ color: '#001B58', textDecoration: 'none',width:160,  display:'flex', gap:'10px', padding:'7px 12px', borderRadius:'5px'}}>
                    <SettingsOutlined sx={{color:'#001B58', }} />
                    <Typography sx={{ fontWeight:'600',fontSize:'14px'}}>Settings</Typography>
                </Link>

                <Link to={'/WhoWeAre'} style={{ color: '#001B58', textDecoration: 'none',width:160,  display:'flex', gap:'10px', padding:'7px 12px', borderRadius:'5px'}}>
                    <LogoutOutlined sx={{color:'#001B58', transform: 'rotate(180deg)'}} />
                    <Typography sx={{ fontWeight:'600',fontSize:'14px'}}>Logout</Typography>
                </Link>
            </Box>

            <Box sx={{width:'100%', display:'flex', justifyContent:'center'}}>
            <Box sx={{
                width:180,
                height:150, 
                background:'#e8f1fa', 
                borderRadius:'7px',
                display:'flex',
                flexDirection:'column',
                alignItems:'center',
                padding:'10px 2px',
                justifyContent:'space-between'
                }}>
                    <img src={currency} width={100} height={70} />
                <p style={{textAlign:'center', fontSize:'9px', fontFamily:'sans-serif', color:'GrayText'}}>Let's start<br />exchanging currencies!</p>
                <button style={{background:'#0065D7', color:'#fff', border:'none', borderRadius:'20px', padding:'10px', width:'70%'}}>Get Started</button>
            </Box>
            </Box>
        </Box>
    )
}


export default SideNav;