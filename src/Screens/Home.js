import { Box, Button, Grid, Typography } from "@mui/material";
import React from "react";
import Inprogress from "../Components/Inprogress";
import canada from '../Components/Assets/canada.png'
import colambia from '../Components/Assets/colombia.png'
import nirobi from '../Components/Assets/nicaragua.png'
import venuzila from '../Components/Assets/venezuela.png'
import { KeyboardArrowRight, Star } from "@mui/icons-material";
import sunShine from '../Components/Assets/sunlight.png'
import stars from '../Components/Assets/stars.svg'
import { useNavigate } from "react-router-dom";
function Home({ screenHeight, screenSize }) {
    const navigate = useNavigate()
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: { xs: 'column',sm:'column', md: 'row' },
                justifyContent: 'space-between',
                alignItems: 'center',
                bgcolor:  screenSize > 900 ? '#f7f9fc' : '#F9F7F3',
                position: 'relative',
                width: '100%',
                overflow: 'hidden',
                marginTop:screenSize > 900 ? '0' : '2.5rem',
                gap:screenSize > 900 ? '0' : '1rem'
            }}
        >
            {/* Left Side Content */}
            <img src={sunShine} style={{ width: '250px', height: '250px', position: 'absolute', top: screenSize > 900 ? '10%' : '1%', left: screenSize > 900 ? '4%' : '1%', opacity: '0.3', zIndex:999 }} /> 
            <img src={stars} style={{ width: '50px', height: '50px', position: 'absolute', top: screenSize > 900 ? '18%' : '0%', left: screenSize > 900 ? '53%':'80%',zIndex:999 }}/>
            <Box sx={{ width: '150px', height: '150px', position: 'absolute',  top:  screenSize > 900 ? '65%' : screenSize > 460 ? '20%' :'30%', right: screenSize > 900 ? '50%' : '10%', backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.03',zIndex:999 }}>
            </Box>
            <Box sx={{ position: screenSize > 900 ? 'absolute' : 'none', background: 'transparent', top: "20%", left: '7.5%', width: screenSize > 900 ? '45%' : '90%', display: 'flex', flexDirection: 'column', gap: '15px',zIndex:9999, backgroundColor:'none', }}>
                    {/* Flags */}
                    <Box sx={{ display: 'flex', flexDirection: 'row', gap: '.5rem', alignItems: 'center' }}>
                        {
                            [venuzila, nirobi, canada, colambia, canada].map((v, i) => {
                                return (
                                    <img src={v} height={22} width={22} />
                                )
                            })
                        }
                    </Box>

                    {/* Title */}
                    <Typography variant="h3" gutterBottom sx={{ fontWeight: '700', color: '#001B58' }}>

                        Money Exchange Digital Bank
                    </Typography>

                    {/* Features */}
                    <Box sx={{ display: 'flex', gap: {xl:2,lg:2,md:2,sm:2,xs:1.4}, alignItems: 'center', color: '#0065D7' }}>
                        <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', fontSize:{xl:'1rem',lg:'1rem',sm:'1rem',xs:'0.7rem'} }}><Star sx={{ width: {xl:'0.8em',lg:'0.8rem',md:'0.8rem', sm:'0.8rem', xs:'0.799rem'}, marginRight: '3px' }} /> No Commissions</Typography>
                        <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center', fontSize:{xl:'1rem',lg:'1rem',sm:'1rem',xs:'0.7rem'}}}><Star sx={{ width: {xl:'0.8em',lg:'0.8rem',md:'0.8rem', sm:'0.8rem', xs:'0.799rem'}, marginRight: '3px' }} /> Quick Transfers</Typography>
                        <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center',fontSize:{xl:'1rem',lg:'1rem',sm:'1rem',xs:'0.7rem'} }}><Star sx={{  width: {xl:'0.8em',lg:'0.8rem',md:'0.8rem', sm:'0.8rem', xs:'0.799rem'}, marginRight: '3px' }}/> Better Rates</Typography>
                    </Box>

                    {/* Description */}
                    <Typography variant="body2" color="#001B58" gutterBottom>
                        Simple transfers, payments for utilities, functional statement and card settings
                        for which you used to have to go to the bank branch.
                    </Typography>

                    {/* Buttons */}
                    <Box sx={{ display: 'flex', gap: 2, marginTop:'.5rem' }}>
                        <button 
                        onClick={()=>{
                            navigate('/Signup')
                        }
                        }
                        style={{
                            width: '170px',
                            borderRadius: '25px',
                            background: '#0065D7',
                            color: '#fff',
                            outline: 'none',
                            border: 'none',
                            padding: '10px 0px',
                            cursor: 'pointer',
                            fontWeight: 'bold'
                        }}>
                            Open an account
                        </button>
                        <button style={{
                            background: 'none',
                            color: '#001B58',
                            outline: 'none',
                            border: 'none',
                            padding: '10px 0px',
                            fontWeight: 'bold',
                            cursor: 'pointer', alignItems: 'center', display: 'flex'
                        }}>How it works <KeyboardArrowRight sx={{ width: '0.8em' }} /></button>
                    </Box>

                    {/* Stats */}
                    <Grid container spacing={screenSize < 600 ? 1 : 2} sx={{marginTop:'.8rem'}}>
                        <Grid item xs={4} sx={{borderRight:'1.5px solid #c9c9c9'}}>
                            <Typography sx={{ fontSize: {xl:'15px',lg:'15px', md:'15px', sm:'15px', xs:'11px'}, color: '#001B58' }}>Active users</Typography>
                            <Typography sx={{ fontSize: {xl:'18px',lg:'18px', md:'18px', sm:'18px', xs:'13px'}, color: '#0065D7', fontWeight: '700' }}>5000+</Typography>
                        </Grid>
                        <Grid item xs={4} sx={{borderRight:'1.5px solid #c9c9c9'}}>
                            <Typography sx={{ fontSize: {xl:'15px',lg:'15px', md:'15px', sm:'15px', xs:'11px'}, color: '#001B58' }}>Money Exchanged</Typography>
                            <Typography sx={{ fontSize: {xl:'18px',lg:'18px', md:'18px', sm:'18px', xs:'13px'}, color: '#0065D7', fontWeight: '700' }}>+$1M</Typography>
                        </Grid>
                        <Grid item xs={4}>
                            <Typography sx={{ fontSize: {xl:'15px',lg:'15px', md:'15px', sm:'15px', xs:'11px'}, color: '#001B58' }}>Reviews</Typography>
                            <Typography sx={{ fontSize: {xl:'18px',lg:'18px', md:'18px', sm:'18px', xs:'13px'}, color: '#0065D7', fontWeight: '700' }}>1200+</Typography>
                        </Grid>
                    </Grid>
                </Box>
            { screenSize > 900 ?
                <Box sx={{ flex: 1, position: 'absolute', left: '-17%', top: '-70%', width: '90%', background: '#fff', borderRadius: '50%', height: screenHeight + screenHeight + 100, zIndex: 99 }}>

                </Box>
                :
                null
            }

            {/* Right Side Image */}
            <Box sx={{ flex: 1, textAlign: screenSize > 900 ? 'right' :'center', width: '100%', }}>
               
               
                <Box sx={{
                    width: '100%', background: '#0e58cf', height:  screenSize > 900 ? '130px' : '80px', borderStartEndRadius: '100%', position: 'absolute', bottom: '0px'
                }}>

                </Box>
               
                <img
                    src="https://s3-alpha-sig.figma.com/img/db01/9df7/ac8fd9f6a790fe5e7cc7d6d9bc3eb81d?Expires=1724025600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LRuKSI8KW1qrrj3RmmAvrxYvIzKpJUvn0jlJNcu2yg5~w6Pxd4RVa4eNly7t05qTar37XvHZcERzmamP-ZvZIu5J7g-DLQ0oeYvOGWkc9Rq2MA4CyY~yE0iC3j5XK2vHnQtlfb3vKJ13XL6qsAG24Y~1~k7AVO21hnMsN6gDtSkeT29t~XYSdPxLDB~ld2NtlHsROlzRlUBxMZ8PMbOP8MXZM9jha~ajV0-gf3zl--v~MM64vlHXmiw304oOgBQpYRZXzNgcvtYXc5fUbGasuU-9YTTtZtQyf6HDqzbuvJJzN0ps88A6nvLT6aVx31o30wgDCP1jiyaO-m4pOmX3rw__"
                    alt="Father and son"
                    style={{ width: screenSize > 900 ? '33%' : '100%', height: 'auto', }}
                />

            </Box>
        </Box>
    );
}

export default Home