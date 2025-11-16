import { Box, Typography } from "@mui/material";
import React from "react";
import { CheckCircle } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";


function ProjectFeatures({ screenSize }) {
const navigate = useNavigate()
    
    // Reworked data structure for DMMS features, focusing on Objectives [cite: 47]
    const data = [{
        title: 'Core Monitoring Features',
        // Placeholder image for tracking/logging
        image: 'https://www.ecomsurgicals.com/wp-content/webpc-passthru.php?src=https://www.ecomsurgicals.com/wp-content/uploads/2018/05/complication.jpg&nocache=1',
        points: [
            'Record daily blood sugar levels and time.', 
            'Integrated nutrition and diet tracker tailored for diabetic needs.', 
            'Log and monitor all medication intake and dosage.', 
            'Personalized reminders for medicine, checks, and appointments.'
        ]
    },
    {
        title: 'How It Works (Patient Steps)',
        // Placeholder image for user interaction/sign up
        image: 'https://images.pexels.com/photos/3779448/pexels-photo-3779448.jpeg',
        points: [
            'Sign up and verify your account.', 
            'Set your personalized health goals and medication schedule.', 
            'Easily log sugar readings, meals, and medication via the web platform.', 
            'Receive real-time alerts for abnormal readings or missed medication.',
            'View personalized diet and lifestyle recommendations.',
            'Share your comprehensive health reports directly with your doctor.'
        ]
    },
    {
        title: 'Benefits and Key Advantages',
        // Placeholder image for positive health outcomes/reporting
        image: 'https://images.pexels.com/photos/4033148/pexels-photo-4033148.jpeg',
        points: [
            'Continuous and accurate health tracking minimizes errors from manual logs.', 
            'Generate detailed reports and graphs for better trend analysis.', 
            'Improved medication adherence through smart reminders.', 
            'Insights help you and your doctor manage diabetes more effectively.',
            'Simple, user-friendly interface designed for seamless use.'
        ]
    }
]

    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            
            <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', alignItems: 'center', gap: '1.5rem' }}>
                
                {
                    data.map((item, index) => {
                        return (
                            <Box 
                                key={index}
                                sx={{ 
                                    padding: '2rem 0rem', 
                                    background: index === 1 ? '#e8f1fa' : 'none', 
                                    width:'100%'
                                }}
                            >
                               <Box 
                                   sx={{
                                       width: '85%', 
                                       display: 'flex', 
                                       // Toggle image/text order based on index
                                       flexDirection: screenSize < 900 ? 'column' : ( index === 1 ? 'row-reverse' : 'row'), 
                                       flexWrap: 'wrap', 
                                       justifyContent: 'space-between', 
                                       alignItems:'center', 
                                       gap : screenSize < 900 ? '2rem' : '4%', 
                                       margin:'0 auto'
                                    }}
                                >
                                    {/* Text and Points Section */}
                                    <Box sx={{ width: screenSize < 900 ? '100%':'48%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <Typography sx={{ color: '#001B58', fontSize: '25px', fontWeight: 'bold' }}>{item.title}</Typography>
                                        <Box sx={{ height: '3px', width: { xl: '30%', lg: '30%', md: '35%', sm: '30%', xs: '30%' }, background: '#0065D7' }}></Box>


                                        <Box sx={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                                            {
                                                item.points.map((v, i) => {
                                                    return (
                                                        <Box key={i} sx={{ display: 'flex', flexDirection: 'row', gap: '10px', alignItems:'flex-start' }}>
                                                            <CheckCircle sx={{ color: '#0065D7', marginTop: '4px', fontSize: '1.1rem' }} /> 
                                                            <Typography color={'#001B58'}>{v}</Typography>
                                                        </Box>
                                                    );
                                                })
                                            }
                                            
                                            {/* Action Button for the "How It Works" Section */}
                                            {
                                                index === 1 && 
                                                <button 
                                                    onClick={()=> navigate('/Signup')} 
                                                    style={{ 
                                                        padding: '15px 0px', 
                                                        background: '#0065D7', 
                                                        color: '#fff', 
                                                        borderRadius: '40px', 
                                                        border: 'none', 
                                                        cursor: 'pointer', 
                                                        fontWeight: 'bold',
                                                        width:screenSize < 900 ? '60%' :'35%', 
                                                        marginTop: '15px' 
                                                    }}
                                                >
                                                    Start Tracking
                                                </button>
                                            }
                                        </Box>
                                    </Box>

                                    {/* Image Section */}
                                    <Box sx={{ width: screenSize < 900 ? '100%':'48%', textAlign: index === 1 ? 'left':'right' }}>
                                        <img 
                                            src={item.image} 
                                            alt={`Image representing ${item.title}`}
                                            width={screenSize < 900 ? '100%' : '100%'} // Use 100% of parent box width
                                            style={{ borderRadius: '10px', maxWidth: '500px', height: 'auto' }} 
                                        />
                                    </Box>
                                </Box>
                            </Box>
                        );
                    })
                }

            </Box>

        </Box>
    )
}

export default ProjectFeatures;