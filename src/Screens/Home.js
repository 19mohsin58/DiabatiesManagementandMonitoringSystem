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
function Home({ screenHeight }) {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                justifyContent: 'space-between',
                alignItems: 'center',
                bgcolor: '#f7f9fc',
                position: 'relative',
                width: '100%',
                overflow: 'hidden',

            }}
        >
            {/* Left Side Content */}
            <img src={sunShine} style={{ width: '250px', height: '250px', position: 'absolute', top: '10%', left: '4%', opacity: '0.3', zIndex:999 }} /> 
            <img src={stars} style={{ width: '50px', height: '50px', position: 'absolute', top: '18%', left: '53%',zIndex:999 }}/>
            <Box sx={{ width: '150px', height: '150px', position: 'absolute', top: '65%', right: '50%', backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.03',zIndex:999 }}>
            </Box>
            <Box sx={{ position: 'absolute', background: 'transparent', top: "20%", left: '7.5%', width: '45%', display: 'flex', flexDirection: 'column', gap: '15px',zIndex:9999, backgroundColor:'none', }}>
                    {/* Flags */}
                    <Box style={{ display: 'flex', flexDirection: 'row', gap: '.5rem', alignItems: 'center' }}>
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
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', color: '#0065D7' }}>
                        <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center' }}><Star sx={{ width: '0.8em', marginRight: '3px' }} /> No Commissions</Typography>
                        <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center' }}><Star sx={{ width: '0.8em', marginRight: '3px' }} /> Quick Transfers</Typography>
                        <Typography variant="body1" sx={{ display: 'flex', alignItems: 'center' }}><Star sx={{ width: '0.8em', marginRight: '3px' }} /> Better Rates</Typography>
                    </Box>

                    {/* Description */}
                    <Typography variant="body2" color="#001B58" gutterBottom>
                        Simple transfers, payments for utilities, functional statement and card settings
                        for which you used to have to go to the bank branch.
                    </Typography>

                    {/* Buttons */}
                    <Box sx={{ display: 'flex', gap: 2, marginTop:'.5rem' }}>
                        <button style={{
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
                    <Grid container spacing={2} sx={{marginTop:'.8rem'}}>
                        <Grid item xs={4} sx={{borderRight:'1.5px solid #c9c9c9'}}>
                            <Typography sx={{ fontSize: '15px', color: '#001B58' }}>Active users</Typography>
                            <Typography sx={{ fontSize: '18px', color: '#0065D7', fontWeight: '700' }}>5000+</Typography>
                        </Grid>
                        <Grid item xs={4} sx={{borderRight:'1.5px solid #c9c9c9'}}>
                            <Typography sx={{ fontSize: '15px', color: '#001B58' }}>Money Exchanged</Typography>
                            <Typography sx={{ fontSize: '18px', color: '#0065D7', fontWeight: '700' }}>+$1M</Typography>
                        </Grid>
                        <Grid item xs={4}>
                            <Typography sx={{ fontSize: '15px', color: '#001B58' }}>Reviews</Typography>
                            <Typography sx={{ fontSize: '18px', color: '#0065D7', fontWeight: '700' }}>1200+</Typography>
                        </Grid>
                    </Grid>
                </Box>
            <Box sx={{ flex: 1, position: 'absolute', left: '-17%', top: '-70%', width: '90%', background: '#fff', borderRadius: '50%', height: screenHeight + screenHeight + 100, zIndex: 99 }}>

            </Box>

            {/* Right Side Image */}
            <Box sx={{ flex: 1, textAlign: 'right', width: '100%', }}>
                <Box sx={{
                    width: '100%', background: '#0e58cf', height: '130px', borderStartEndRadius: '100%', position: 'absolute', bottom: '0px'
                }}>

                </Box>
                <img
                    src="https://s3-alpha-sig.figma.com/img/db01/9df7/ac8fd9f6a790fe5e7cc7d6d9bc3eb81d?Expires=1724025600&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=LRuKSI8KW1qrrj3RmmAvrxYvIzKpJUvn0jlJNcu2yg5~w6Pxd4RVa4eNly7t05qTar37XvHZcERzmamP-ZvZIu5J7g-DLQ0oeYvOGWkc9Rq2MA4CyY~yE0iC3j5XK2vHnQtlfb3vKJ13XL6qsAG24Y~1~k7AVO21hnMsN6gDtSkeT29t~XYSdPxLDB~ld2NtlHsROlzRlUBxMZ8PMbOP8MXZM9jha~ajV0-gf3zl--v~MM64vlHXmiw304oOgBQpYRZXzNgcvtYXc5fUbGasuU-9YTTtZtQyf6HDqzbuvJJzN0ps88A6nvLT6aVx31o30wgDCP1jiyaO-m4pOmX3rw__"
                    alt="Father and son"
                    style={{ width: '33%', height: 'auto', }}
                />

            </Box>
        </Box>
    );
}

export default Home