import React, { useEffect, useState } from "react";
import canada from './Assets/canada.png'
import colambia from './Assets/colombia.png'
import nirobi from './Assets/nicaragua.png'
import venuzila from './Assets/venezuela.png'
import { Box, Typography } from "@mui/material";

export default function Slider({ screenHeight }) {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [sliderData, setSliderData] = useState([{
        image: 'https://s3-alpha-sig.figma.com/img/7d77/728b/9bfea642063c95a46ac2f2d3a79f8a0e?Expires=1723420800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=K5LQeWJx7s8taKuk0PgXO3f5IPuG8HhE3MqnzcmNhZfJ7KWCJ0ua5yu3Xh9EXcpNwrbtpNVfAp85Jl8ofh1NMyLhL4pORF7IVIy1nMicRormziJj~Qm73Nk91BSc5Y28DU0b4ybhFtzQyyykVzfYV1z6Rvi5B8czeBxCuP5xWG7Uoi13hk9FLrt3iVv~2Q6QvYPu~714R9VxHSdKbQGt0PjR7midtI-vGU-1MtjrSo~ON3S06Mq-7StBuZ7tQ5QETJ0xWix9~aePlaAopr~cab8x6u9XW-qdP7GMuety6ZjqThGHf2l5vwM-5LMKCNk5wOfs725gR6w6vS0zddPsEg__',
        title: 'Quick Transfers',
        description: 'Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.'
    },
    {
        image: 'https://s3-alpha-sig.figma.com/img/b43c/8ae4/f4d196ca5c38d010d811d9d8ab6f0a14?Expires=1723420800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=fbLLj4H~JeNkk7yqrBWsH1bhwZoCLBmR6kypxJT1HsQuE-3~b6ubwolP0gN~~Cn8w6icmZzIffeV3ljIqNbnlcjQ7XE~Sf4crxTzS5gSdISCsnrE3Ji1j7JoSxtB8sXplvP3-PrC83mU-pau8H1woaHgAHHdb7XQrSYcHtv9WVxwM8F2WkaDo6B42sfxGfilZEf3dOEv6Pobu-KE1uVwvRavfuLt5VvxwMvzt4gnQMutc8x64it-YU4vJTWrlK~hYVobPMHKHfWKMD5EMPVEUN1knjKCQYHagS8xcSmM9hmoSSWhJP0GGcbuIBZK4cenTCqx-CDOwvJjV~sra-1sxQ__',
        title: 'Better Rates',
        description: 'Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.'
    },
    {
        image: 'https://s3-alpha-sig.figma.com/img/6656/c0bc/14f6e8a4049f35b3cce28ad441d95c78?Expires=1723420800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=RLw-RVDBFM1F3v13bmepCXHg0Ao0O1dNz-Y02qlG57ucGicO9zsTYyIH0ajCoXPvv~b8P~4AgErwBuvzce--XJIRbNaqRerLgTTEgS6WpN2mJGKHgzlTqj4oHMOHmZmbJfIC-jPrmWOz~xPcEVj-hi9THPvcD9Ih8PNlIhNAarlRVyFn0RU4yvDerpHlzpTj-vzYVkSziH0VmqUmGswpXp2piwlHWoOvTlQNzwmQAnZ3JHHpc-ZZ8NwPqmMFYdgP6rQT3pf6LD9CX0oHzJItEJ9BjFQcbZmnP3VfLQS~SkJLEBGpmm8FO62BpfWqfjCBVMXJyHjZ~ix8JVEGCARa0w__',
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