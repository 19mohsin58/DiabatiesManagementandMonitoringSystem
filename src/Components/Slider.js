import React, { useEffect, useState } from "react";
import canada from './Assets/canada.png'
import colambia from './Assets/colombia.png'
import nirobi from './Assets/nicaragua.png'
import venuzila from './Assets/venezuela.png'
import { Box, Typography } from "@mui/material";
import slider1 from './Assets/Slider 1.png'
import slider2 from './Assets/Slider 2.png'
import slider3 from './Assets/Slider 3.png'

export default function Slider({ screenHeight }) {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [sliderData, setSliderData] = useState([{
        image: slider1,
        title: 'Quick Transfers',
        description: 'Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.'
    },
    {
        image: slider2,
        title: 'Better Rates',
        description: 'Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.'
    },
    {
        image: slider3,
        title: 'No Commisions',
        description: 'Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.'
    }
    ])

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % sliderData.length);
        }, 3000);
        return () => clearInterval(interval); // Cleanup the interval on component unmount
    }, [sliderData.length]);


    return (
        <Box style={{
            width: '100%', position: 'relative', height: screenHeight - 30, borderRadius: '10px', backgroundImage: `url(${sliderData[currentSlide]?.image})`,  backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
        }}>
            <Box style={{display:'flex', flexDirection:'column', justifyContent:'flex-end', height:"100%", alignItems:'center', background:'rgba(0,0,0,0.2)', borderRadius:'10px'}} >
               
               <Box style={{width:'80%',display:'flex', flexDirection:'column', color:'#fff', gap:'1.5rem'}}>
                <Box style={{display:'flex', flexDirection:'row', gap:'.5rem', alignItems:'center'}}>
                    {
                        [venuzila, nirobi,canada,colambia, canada].map((v,i)=>{
                            return (
                                <img src={v} height={22} width={22}/>
                            )
                        })
                    }
                </Box>

                <Box>
                    <Typography sx={{fontSize:'2.5vw', lineHeight:'1'}}>{sliderData[currentSlide]?.title}</Typography>
                </Box>
                { currentSlide === 0 &&
                    <Box>
                    <ul style={{display:'flex', flexDirection:'row', justifyContent:'space-around',  fontSize:'1vw'}}>
                        <li>No Commissions</li>
                        <li>Quick Transfer</li>
                        <li>Better Rates</li>
                    </ul>
                </Box>
                }
                <Box>
                    <Typography sx={{fontSize:'1vw'}}>{sliderData[currentSlide]?.description}</Typography>
                </Box>
                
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