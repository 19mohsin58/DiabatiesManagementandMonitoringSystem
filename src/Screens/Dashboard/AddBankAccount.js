import { Box, Typography } from "@mui/material";
import React from "react";
import { useState } from "react";


function AddBankAccount({ screenHeight }) {
  return (
    <Box sx={{ width: '94.7%' }}>
      <Box sx={{
        backgroundColor: '#FFF', padding: '16px 2rem', borderRadius: '8px', display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-around',
        alignItems: 'center',
        // gap: '15px',
        width: { xl: '45%', lg: '50%', md: '55%' },
        marginTop: '1.5rem',
        height: screenHeight / 2.5
        // justifyContent:'center',
        // height:'100%',
      }}>
        <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#001B58', }}>Cuentas Bancarias.</Typography>
          <Typography sx={{ color: 'GrayText', fontSize: '13px' }}>
            Let's Get started with setting up your dashboard.
          </Typography>
        </Box>
        <Typography sx={{ color: '#001B58', fontSize: '15px', textAlign: 'center' }}>
        Actualmente no tienes ninguna cuenta bancaria asociada. Si deseas agregar un, por favor haz click en el botónde abajo.
        </Typography>
        <button style={{ backgroundColor: '#0065D7', color: '#fff', padding: '1rem 24px', borderRadius: '24px', border: 'none', width: '100%', cursor: 'pointer', fontWeight: 'bold', fontSize: "17px" }}>
        Agregar Cuenta Bancaria
        </button>
      </Box>
    </Box>
  )
}

export default AddBankAccount;