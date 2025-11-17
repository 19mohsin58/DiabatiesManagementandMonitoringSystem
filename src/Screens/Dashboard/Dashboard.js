import { Box, Typography, Badge, Drawer, List, ListItem, ListItemText, Divider, Button} from "@mui/material";
import React, { useEffect, useState } from "react";
import Inprogress from "../../Components/Inprogress";
import SideNav from "./SideNav";
import { Mail, NotificationAdd, Notifications, Person, ReportOutlined,Clear } from "@mui/icons-material";
import Avatar from '@mui/material/Avatar';
import { Route, Routes, useNavigate } from "react-router-dom";
import DashboardOverview from "./Start";
import WhatsApp from '../../Components/Assets/Whatsapp.png'
import NewLogForm from "./Trasaction";
import MyAccount from "./MyAccounts";
import LogHistory from "./History";
import HealthReports from "./AddBankAccount";
import UserProfile from "./IdentityVerification";
import SettingsManagement from "./EmailVerification";
import NavBar from "../../Components/NavBar";

// --- MOCK DATA ---
const MOCK_MESSAGES = [
    { id: 1, sender: 'Dr. Zeeshan', content: 'Please check your post-dinner logs for 11/15.', type: 'message', unread: true },
    { id: 2, sender: 'DMMS System', content: 'Low Glucose Alert: 11/16, 3:00 PM.', type: 'alert', unread: true },
];

// --- 1. DRAWER SUB-COMPONENT (Popup) ---
const MessageNotificationDrawer = ({ open, onClose, type, data, userName, handleItemClick }) => {
    const isMessages = type === 'messages';
    const title = isMessages ? 'Doctor Messages' : 'Health Alerts & Reminders';

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            PaperProps={{ sx: { width: { xs: '85%', sm: '50%', md: '30%' } } }}
        >
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {isMessages ? <Mail sx={{ mr: 1 }} /> : <Notifications sx={{ mr: 1 }} />} {title}
                </Typography>
                <Button onClick={onClose} startIcon={<Clear />} size="small">Close</Button>
            </Box>
            <Divider />
            
            <List>
                {data.length > 0 ? data.map((item) => (
                    <ListItem 
                        key={item.id} 
                        onClick={() => handleItemClick(item)} 
                        sx={{ 
                            cursor: 'pointer', 
                            borderLeft: item.unread ? '4px solid #0065D7' : 'none', 
                            backgroundColor: item.unread ? '#e8f1fa' : '#fff',
                            '&:hover': { backgroundColor: '#f0f0f0' }
                        }}
                    >
                        <ListItemText 
                            primary={item.sender || 'System'}
                            secondary={item.content}
                            primaryTypographyProps={{ fontWeight: item.unread ? 'bold' : 'normal' }}
                        />
                    </ListItem>
                )) : (
                    <ListItem><ListItemText secondary={`No new ${isMessages ? 'messages' : 'alerts'}.`}/></ListItem>
                )}
            </List>
        </Drawer>
    );
};
// -------------------------------------------------------------------------


function Header({ screenHeight, setScreen }) {
    const navigate = useNavigate();
    
    // --- 2. HEADER STATE ---
    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [drawerType, setDrawerType] = useState(null); // 'messages' or 'notifications'

    // Separate messages into counts
    const unreadMessagesCount = messages.filter(m => m.type === 'message' && m.unread).length;
    const unreadNotificationsCount = messages.filter(m => m.type === 'alert' && m.unread).length;

    // --- 3. HANDLERS ---
    const handleOpenDrawer = (type) => {
        setDrawerType(type);
        setDrawerOpen(true);
    };

    const handleCloseDrawer = () => {
        setDrawerOpen(false);
        setDrawerType(null);
    };

    const handleDrawerItemClick = (item) => {
        // Mark the item as read (Frontend simulation)
        setMessages(prevMessages => 
            prevMessages.map(m => m.id === item.id ? { ...m, unread: false } : m)
        );
        
        // Simulation of opening chat/details
        if (item.type === 'message') {
            console.log(`Opening chat/message thread with ${item.sender}...`);
            // *** ACTION: Navigate to a dedicated Chat/Message page ***
            // navigate(`/chat/${item.senderId}`); 
        } else if (item.type === 'alert') {
            console.log(`Viewing alert details for ID ${item.id}...`);
            // *** ACTION: Navigate to Log History filtered by the alert time/log ***
            // navigate(`/history?alertId=${item.id}`);
        }
        handleCloseDrawer();
    };

    const userName = "Farhan Shaikh"; 
    const userRole = "Patient"; 
    
    return (
        <Box sx={{
            width: '100%', background: "#fff", height: screenHeight / 6, display: 'flex',
            flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
        }}>
            
            {/* Left Side: Greeting */}
            <Box sx={{ margin: '.7rem 1.8rem' }}>
                <Typography sx={{ color: '#001B58', fontSize: '28px', fontWeight: '600' }}>
                    Hello 👋 {userName}.
                </Typography>
                <Typography sx={{ color: '#c0c0c0', fontSize: '13px' }}>
                    Welcome to your personalized health dashboard.
                </Typography>
            </Box>


            {/* Right Side: Alerts and Profile */}
            <Box sx={{ display: "flex", gap: '1rem', margin: '1.8rem 1.8rem', alignItems: 'center' }}>
                
                {/* Mail/Message Icon (Open Message Drawer) */}
                <Badge 
                    badgeContent={unreadMessagesCount} 
                    color="primary" 
                    onClick={() => handleOpenDrawer('messages')} 
                    sx={{ cursor: 'pointer' }}
                >
                    <Mail sx={{ color: unreadMessagesCount > 0 ? '#0065D7' : '#c0c0c0' }} />
                </Badge>
                
                {/* Notifications/Alerts Icon (Open Notification Drawer) */}
                <Badge 
                    badgeContent={unreadNotificationsCount} 
                    color="error" 
                    onClick={() => handleOpenDrawer('notifications')} 
                    sx={{ cursor: 'pointer' }}
                >
                    <Notifications sx={{ color: unreadNotificationsCount > 0 ? '#FF9800' : '#c0c0c0' }} />
                </Badge>

                {/* User Avatar and Info */}
                <Box 
                    onClick={()=>{
                        setScreen('profile') 
                        navigate('/profile') 
                    }}
                    sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '10px', cursor:'pointer'}}
                >
                    <Avatar sx={{ width: '40px', height: '40px', background: '#0065D7', color: '#fff', fontSize: '18px' }}>
                        {userName.charAt(0)}
                    </Avatar>

                    <Box>
                        <Typography sx={{ color: '#001B58', fontSize: '15px', fontWeight: '600' }}>{userName.split(' ')[0]} {userName.split(' ')[1].charAt(0)}.</Typography>
                        <Typography sx={{ color: '#c0c0c0', fontSize: '13px' }}>{userRole} Account</Typography>
                    </Box>
                </Box>
            </Box>

            {/* --- Message/Notification Popup (Drawer) --- */}
            {drawerType && (
                <MessageNotificationDrawer
                    open={drawerOpen}
                    onClose={handleCloseDrawer}
                    type={drawerType}
                    data={messages.filter(m => m.type === (drawerType === 'messages' ? 'message' : 'alert'))}
                    userName={userName}
                    handleItemClick={handleDrawerItemClick}
                />
            )}
        </Box>
    );
}

function Dashboard({screenSize,setScreenHeight,screenHeight, setUser}) {
    
   
    const phoneNumber = '+923052908890'; // Replace with your phone number
    const message = ''; // Optional pre-filled message
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    const [screen, setScreen] = useState('dashboard')


    return (
      screenSize > 900 ?
      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>


      <Box sx={{ width: { xl: '18%', lg: '21%', md: '24%' }, }}>
          <SideNav screenHeight={screenHeight} setScreen={setScreen} screen={screen} setUser={setUser} />
      </Box>

      <Box sx={{ width: { xl: "81.8%", lg: "78.8%", md: "76%" }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Header screenHeight={screenHeight} setScreen={setScreen} setUser={setUser} />
         
          <Routes>
              <Route element={<DashboardOverview />} path="/dashboard" />
              <Route element={<NewLogForm screenHeight={screenHeight} />} path="/New_Log" />
              <Route element={<MyAccount screenHeight={screenHeight}  />} path="/My_Account" />
              <Route element={<LogHistory screenHeight={screenHeight}  />} path="/History" />
              <Route element={<HealthReports screenHeight={screenHeight} />} path="reports" />
              <Route element={<UserProfile screenHeight={screenHeight} />} path="profile" />
              <Route element={<SettingsManagement screenHeight={screenHeight} />} path="settings" />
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

        <Typography sx={{fontSize:'14px', fontWeight:'500', color:'#001B58'}}>Tendrás que ingresar desde una computadora para acceder a tu perfil. <br /> Thanks!</Typography>
    </Box>
    <Box sx={{ width: '200px', height: '200px', position: 'fixed', top: '10%', left: '3%', backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.03',zIndex:-1 }}>
    </Box>
  </Box>
    )
}

export default Dashboard