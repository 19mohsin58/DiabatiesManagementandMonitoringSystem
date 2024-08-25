import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import NeedHelp from './NeedHelp';
import Footer from './Footer';

const TermsAndConditions = (screenSize, screenHeight) => {
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem',  paddingTop: {xl:'9rem', lg:'8rem', md:'7rem', sm:'3.5rem', xs:'3.5rem'} }}>
        
        <Box sx={{width:'85%', margin:'0 auto', background:'#bbc9be', height:'300px', marginBottom:'2rem', borderRadius:'8px'}}>
            
        </Box>


        
        <Box sx={{width:'85%', margin:'0 auto', position: 'relative',}}>
        <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '-2%', lg: '-2%', md: '-2%', sm: '1%', xs: '0.7%' }, left: { xl: '-1%', lg: '-1%', md: '-1%', sm: '-1%', xs: '-1%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
        </Box>
        <Box component="header" sx={{ marginBottom: '40px', width:screenSize?.screenSize > 900 ? '50%' : '100%' }}>
                <Typography sx={{fontSize:'35px', color:'#001B58', fontWeight:"bold"}}>
                    Our <span style={{ color: '#0065D7' }}>Terminos y<br /> Condiciones</span>
                </Typography>
                <Typography  sx={{ marginTop: '16px', color:"#001B58" }}>
                    Simple transfers, payments for utilities, functional statement and card settings
                    for which you used to have to go to the bank branch.
                </Typography>
            </Box>

            <Box component="section" sx={{ marginBottom: '20px' }}>
                <Typography sx={{ marginBottom: '10px', fontSize:"30px", color:'#001B58', fontWeight:'bold' }}>
                    License
                </Typography>
                <Typography  sx={{ marginBottom: '32px', fontSize:"25px", color:'#0065D7', fontWeight:'500' }}>
                    Cococambios International Ltd.
                </Typography>

                <Typography sx={{ marginBottom: '10px', fontSize:"30px", color:'#001B58', fontWeight:'bold' }}>
                    Programme Effective Since
                </Typography>
                <Typography  sx={{ marginBottom: '32px', fontSize:"25px", color:'#0065D7', fontWeight:'500' }}>
                    25th of July, 2024
                </Typography>

               

               
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong>Introduction</strong> <br />  Bienvenido al sitio web de Coco Cambios. Estos términos y condiciones regulan el uso de nuestros servicios en línea. Al acceder y utilizar este sitio web, usted acepta cumplir y estar sujeto a estos términos y condiciones. Si no está de acuerdo con alguna parte de estos términos, por favor no utilice nuestro sitio web.
                </Typography>
               

               
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong>Servicios Ofrecidos</strong> <br /> Coco Cambios ofrece servicios de compra y venta de divisas a través de su plataforma en línea. Nos reservamos el derecho de modificar o interrumpir temporal o permanentemente nuestros servicios sin previo aviso.
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong>Registro de Usuarios</strong> <br />   Algunas funciones de nuestro sitio pueden requerir que los usuarios se registren proporcionando información personal. Usted es responsable de mantener la confidencialidad de su cuenta y contraseña, así como de todas las actividades que ocurran bajo su cuenta.
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px' ,color:'#001B58'}}>
                    <strong> Uso Adecuado del Sitio Web</strong> <br />  Usted acepta utilizar nuestro sitio web únicamente para fines legales y de acuerdo con estos términos y condiciones. Se prohíbe cualquier uso no autorizado del sitio, incluyendo pero no limitado a la realización de transacciones fraudulentas, interferir con el funcionamiento del sitio, o recolectar datos de usuarios sin autorización.
                </Typography>

                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong> Transacciones y Pagos</strong>  <br /> Las transacciones realizadas a través de nuestro sitio están sujetas a las tasas de cambio vigentes y a las políticas de pago especificadas en el momento de la transacción. Nos reservamos el derecho de aplicar cargos por servicios y comisiones, los cuales serán claramente comunicados antes de la confirmación de la transacción.
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong>Propiedad Intelectual</strong>  <br /> El contenido, diseño y todos los materiales del sitio web son propiedad de Coco Cambios o se utilizan bajo licencia. Usted acepta no reproducir, distribuir, modificar o crear obras derivadas de dicho contenido sin nuestro consentimiento previo por escrito.
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong> Limitación de Responsabilidad</strong>  <br /> Coco Cambios no se hace responsable de cualquier daño directo, indirecto, incidental, especial, emergente o punitivo que surja del uso de nuestro sitio web, incluso si se nos ha informado de la posibilidad de tales daños.
                </Typography>

                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong> Modificaciones</strong>  <br /> Nos reservamos el derecho de modificar estos términos y condiciones en cualquier momento. Cualquier modificación entrará en vigor inmediatamente después de la publicación en el sitio web. Es su responsabilidad revisar periódicamente estos términos y condiciones para estar al tanto de las modificaciones.
                </Typography>

                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong> Ley Aplicable y Jurisdicción</strong>  <br /> Estos términos y condiciones se regirán e interpretarán de acuerdo con las leyes del país, sin tener en cuenta sus disposiciones sobre conflictos de leyes. Cualquier disputa que surja de estos términos y condiciones será sometida a la jurisdicción exclusiva del país.
                </Typography>
                
            </Box>

          
        </Box>
        <NeedHelp screenHeight={screenHeight} screenSize={screenSize?.screenSize} />
        <Footer screenHeight={screenHeight?.screenHeight} screenSize={screenSize?.screenSize} />
       
        </Box>
    );
};

export default TermsAndConditions;
