import React, { useEffect, useState } from "react";
// Replaced currency flags with relevant icons (you should import these)
import glucoseIcon from './Assets/glucose_icon.png'
import mealIcon from './Assets/meal_icon.png'
import alertIcon from './Assets/report_icon.png'

import { Box, Typography } from "@mui/material";

// Placeholder imports for health-themed slider images
import slider1 from './Assets/Slider1.png' // Image of a clean dashboard
import slider2 from './Assets/Slider2.png' // Image of a graph/report
import slider3 from './Assets/Slider3.png' // Image of a medication reminder alert

export default function Slider({ screenHeight , screenSize}) {
    const [currentSlide, setCurrentSlide] = useState(0)
    
    // Updated slider content for DMMS features
    const [sliderData, setSliderData] = useState([{
        image: slider1,
        title: 'Easy, Accurate Logging',
        description: 'Effortlessly record your blood sugar levels and contextual information like meals and activity in one place.'
    },
    {
        image: slider2,
        title: 'Smart Alerts & Reminders',
        description: 'Never miss a check or a dose of medication with personalized, automated reminders and warnings for abnormal readings.'
    },
    {
        image: slider3,
        title: 'Data-Driven Insights',
        description: 'Generate comprehensive reports and visual trends to better understand your patterns and share precise data with your doctor.'
    }
    ])

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % sliderData.length);
        }, 3000);
        return () => clearInterval(interval); // Cleanup the interval on component unmount
    }, [sliderData.length]);

    // Icons replacing flags (using placeholders for conceptual health icons)
    const healthIcons = [glucoseIcon, mealIcon, alertIcon, glucoseIcon, mealIcon];

    return (
        <Box style={{
            width: '100%', 
            position: 'relative', 
            height: screenHeight - 30, 
            borderRadius: '10px', 
            // Ensure you have these placeholder images in your Assets folder
            backgroundImage: `url(${sliderData[currentSlide]?.image})`, 
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
        }}>
            <Box style={{display:'flex', flexDirection:'column', justifyContent:'flex-end', height:"100%", alignItems:'center', background:'rgba(0,0,0,0.5)', borderRadius:'10px'}} >
                
               <Box style={{width:'80%',display:'flex', flexDirection:'column', color:'#fff', gap:'1.5rem'}}>
                {/* Icons replacing the flags */}
                <Box style={{display:'flex', flexDirection:'row', gap:'.5rem', alignItems:'center'}}>
                    {
                        healthIcons.map((v,i)=>{
                            return (
                                <img key={i} src={v} height={22} width={22} alt="Health feature icon" />
                            )
                        })
                    }
                </Box>

                <Box>
                    <Typography sx={{fontSize:'20px', lineHeight:'1', fontWeight: 'bold'}}>{sliderData[currentSlide]?.title}</Typography>
                </Box>
                
                {/* Feature List (Content Updated) */}
                { currentSlide === 0 && screenSize > 900 &&
                    <Box>
                    <ul style={{display:'flex', flexDirection:'row', justifyContent:'space-around', fontSize:'1vw', paddingLeft: 0, listStyle: 'none'}}>
                        <li>Glucose Tracking</li>
                        <li>Meal Logging</li>
                        <li>Medication Alerts</li>
                    </ul>
                </Box>
                }
                
                <Box>
                    <Typography sx={{fontSize:{ xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>{sliderData[currentSlide]?.description}</Typography>
                </Box>
                
                {/* Carousel Navigation Dots */}
                <Box style={{display:'flex', flexDirection:'row', gap:'.7rem', alignItems:'center', marginBottom:'1.5rem'}}>
                {
                    [1,2,3].map((v,i)=>{
                        return (
                            <div key={i} style={{width:'25%', background: i === currentSlide ? '#fff' : '#f2f2f2', height: i === currentSlide ?'4px' :'3px', borderRadius:'2px'}} />
                        )
                    })
                }
                </Box>
               </Box>
            </Box>
        </Box>
    )
}