import { Box, TextField, Typography } from "@mui/material";
import React from "react";
// Placeholder image for a support agent or healthcare professional
import Contact from '../Components/Assets/Contact.png' 
import { useNavigate } from "react-router-dom";

function ContactUs({ screenHeight, screenSize }) {
    const navigate = useNavigate()

    // Function to handle form submission (replace alert with actual API call later)
    const handleSubmit = () => {
        // IMPORTANT: In a real Spring Boot backend, this is where you would
        // collect form data and make a POST request to a controller like /api/v1/contact.
        console.log("Contact form submitted! Data ready to be sent to backend.");
        // You could add a temporary state/snackbar here to show success message.
    };

    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            {/* Decorative Element */}
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '-7%', lg: '-7%', md: '-7%', sm: '0%', xs: '0%' }, left: { xl: '6%', lg: '6%', md: '6%', sm: '3%', xs: '3%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', gap: '1.5rem' }}>
                <Box sx={{ width: screenSize > 900 ? '50%' : '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <Box>
                        {/* Title Updated */}
                        <Typography sx={{ color: '#001B58', fontSize: { xl: '35px', lg: '35px', md: '35px', sm: '35px', xs: '28px' }, fontWeight: 'bold' }}>Get In Touch</Typography>
                    </Box>
                    {/* Description Updated */}
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Have a question about tracking features, reports, or technical support? Send us a message and our DMMS team will respond shortly.</Typography>
                </Box>

                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: "space-between", marginTop: '1rem' }} >
                    
                    {/* Left Side: Form Fields */}
                    <Box component="form" onSubmit={(e) => { e.preventDefault(); handleSubmit(); }} sx={{ width: screenSize < 900 ? '100%' : '60%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                                Email
                            </Typography>
                            <TextField required type="email" placeholder="example@dmms.com" fullWidth />
                        </Box>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                                Name
                            </Typography>
                            <TextField required type="text" placeholder="Full Name" fullWidth />
                        </Box>

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <Typography sx={{ fontWeight: 'bold', color: '#001B58', marginLeft: '5px' }}>
                                Message
                            </Typography>
                            <TextField required type="text" placeholder="Write your Message Here" multiline rows={4} fullWidth />
                        </Box>
                        
                        {/* Submit Button */}
                        <Box sx={{ width: screenSize < 900 ? '100%' : '100%', marginTop: '0.5rem' }}>
                            <button type="submit" style={{ padding: '15px 0px', background: '#0065D7', color: '#fff', borderRadius: '40px', border: 'none', cursor: 'pointer', width: '100%', fontWeight: 'bold' }}>
                                Send Message
                            </button>
                        </Box>
                    </Box>

                    {/* Right Side: Contact Image */}
                    {screenSize > 900 &&
                        <Box sx={{ width: '30%' }}>
                            {/* Ensure this image is relevant to support/help */}
                            <img src={Contact} alt="Health support agent assisting user" width={'100%'} height={'auto'} style={{ maxHeight: '370px' }} />
                        </Box>
                    }
                </Box>
                
                {/* Note: The final button block from your original code was merged into the form component above. */}
            </Box>
        </Box>
    )
}

export default ContactUs