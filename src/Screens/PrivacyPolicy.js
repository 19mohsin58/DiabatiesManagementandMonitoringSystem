import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import NeedHelp from './NeedHelp';
import Footer from './Footer';

const PrivacyPolicy = (screenSize, screenHeight) => {
    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', paddingTop: {xl:'9rem', lg:'8rem', md:'7rem', sm:'3.5rem', xs:'3.5rem'} }}>
            <Box sx={{width:'85%', margin:'0 auto', background:'#bbc9be', height:'300px', marginBottom:'2rem', borderRadius:'8px'}}>
            
            </Box>
        
        <Box sx={{width:'85%', margin:'0 auto',position: 'relative'}}>
        <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '-2%', lg: '-2%', md: '-2%', sm: '1%', xs: '0.7%' }, left: { xl: '-1%', lg: '-1%', md: '-1%', sm: '-1%', xs: '-1%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
        </Box>
        <Box component="header" sx={{ marginBottom: '40px', width:screenSize?.screenSize > 900 ? '50%' : '100%' }}>
                <Typography sx={{fontSize:'35px', color:'#001B58', fontWeight:"bold"}}>
                    Our <span style={{ color: '#0065D7' }}>Política de <br /> privacidad y cookies</span>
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

                <Typography sx={{ marginBottom: '20px' ,color:'#001B58'}}>
                    En Coco Cambios, valoramos y respetamos su privacidad. Esta Política de Privacidad describe cómo recopilamos, usamos, divulgamos y protegemos su información personal cuando visita nuestro sitio web y utiliza nuestros servicios.
                </Typography>

                <Typography  sx={{ marginTop: '20px', marginBottom: '10px', color:'#001B58', fontSize:'20px', fontWeight:'bold' }}>
                    1. Información que Recopilamos
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong>1.1 Información Personal:</strong> Recopilamos información personal que usted nos proporciona directamente, como su nombre, dirección de correo electrónico, número de teléfono y detalles de contacto, cuando se registra en nuestro sitio web, solicita información o realiza una transacción.
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px' }}>
                    <strong>1.2 Información de Uso:</strong> Recopilamos información sobre cómo interactúa con nuestro sitio web, incluyendo su dirección IP, el tipo de navegador, el sistema operativo, las páginas visitadas y la fecha y hora de su visita.
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong>1.3 Cookies y Tecnologías Similares:</strong> Utilizamos cookies y tecnologías similares para mejorar su experiencia en nuestro sitio web. Las cookies son archivos que se almacenan en su dispositivo y nos permiten recordar sus preferencias y realizar un seguimiento de su actividad en nuestro sitio.
                </Typography>

                <Typography sx={{ marginTop: '20px', marginBottom: '10px',color:'#001B58',  fontSize:'20px', fontWeight:'bold' }}>
                    2. Uso de la Información
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    Utilizamos la información recopilada para los siguientes fines:
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong>2.1 Proveer y mejorar nuestros servicios:</strong> Utilizamos su información para procesar transacciones, responder a sus consultas y mejorar nuestros servicios.
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong>2.2 Comunicaciones:</strong> Podemos utilizar su información para enviarle actualizaciones, promociones y otras comunicaciones relacionadas con nuestros servicios.
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px' ,color:'#001B58'}}>
                    <strong>2.3 Análisis:</strong> Utilizamos la información de uso para analizar y mejorar el rendimiento y la funcionalidad de nuestro sitio web.
                </Typography>

                <Typography sx={{ marginTop: '20px', marginBottom: '10px' ,color:'#001B58'}}>
                    3. Compartición de la Información
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong>3.1 Proveedores de Servicios:</strong> Podemos compartir su información con proveedores de servicios que nos ayudan a operar nuestro sitio web y realizar transacciones, como procesadores de pagos y servicios de hosting.
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong>3.2 Cumplimiento Legal:</strong> Podemos divulgar su información si así lo requiere la ley o para proteger nuestros derechos, privacidad, seguridad o propiedad, o la de nuestros usuarios.
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '10px',color:'#001B58' }}>
                    <strong>3.3 Transacciones Comerciales:</strong> En caso de fusión, adquisición o venta de activos, su información puede ser transferida como parte de la transacción.
                </Typography>

                <Typography sx={{ marginTop: '20px', marginBottom: '10px',color:'#001B58',  fontSize:'20px', fontWeight:'bold' }}>
                    4. Seguridad de la Información
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '20px',color:'#001B58' }}>
                    Implementamos medidas de seguridad razonables para proteger su información personal contra acceso no autorizado, alteración, divulgación o destrucción. Sin embargo, ningún método de transmisión por Internet o de almacenamiento electrónico es 100% seguro, por lo que no podemos garantizar la seguridad absoluta.
                </Typography>

                <Typography sx={{ marginTop: '20px', marginBottom: '10px' ,color:'#001B58',  fontSize:'20px', fontWeight:'bold'}}>
                    5. Sus Derechos
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '20px', color:'#001B58' }}>
                    Dependiendo de su ubicación, puede tener derechos relacionados con su información personal, como el derecho a acceder, corregir o eliminar su información. Para ejercer estos derechos, por favor contáctenos utilizando la información proporcionada a continuación.
                </Typography>

                <Typography sx={{ marginTop: '20px', marginBottom: '10px', color:'#001B58',  fontSize:'20px', fontWeight:'bold' }}>
                    6. Enlaces a Otros Sitios
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '20px', color:'#001B58' }}>
                    Nuestro sitio web puede contener enlaces a otros sitios web que no están bajo nuestro control. No somos responsables de las prácticas de privacidad o del contenido de esos sitios web.
                </Typography>

                <Typography  sx={{ marginTop: '20px', marginBottom: '10px', color:'#001B58',  fontSize:'20px', fontWeight:'bold' }}>
                    7. Cambios en la Política de Privacidad
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '20px', color:'#001B58' }}>
                    Podemos actualizar esta Política de Privacidad de vez en cuando para reflejar cambios en nuestras prácticas o en la ley. Le notificaremos sobre cualquier cambio publicando la nueva versión en nuestro sitio web.
                </Typography>

                <Typography sx={{ marginTop: '20px', marginBottom: '10px', color:'#001B58',  fontSize:'20px', fontWeight:'bold' }}>
                    8. Contacto
                </Typography>
                <Typography variant="body1" sx={{ marginBottom: '40px', color:'#001B58' }}>
                    Si tiene alguna pregunta sobre esta Política de Privacidad o sobre cómo manejamos su información personal, por favor contáctenos en:
                </Typography>

                <Box  sx={{ fontSize: '16px', color: '#001B58' }}>
                   <span style={{ fontWeight:'bold', color: '#001B58' }}>Coco Cambios</span> <br />
                    <a href='mailto:soporte@cococambios.com' style={{textDecoration:'none', cursor:'pointer', color:"#001B58"}}>soporte@cococambios.com</a><br />
                    +34 610 53 41 99
                </Box>
            </Box>

          
        </Box>
        <NeedHelp screenHeight={screenHeight} screenSize={screenSize?.screenSize} />
        <Footer screenHeight={screenHeight?.screenHeight} screenSize={screenSize?.screenSize} />
       
        </Box>
    );
};

export default PrivacyPolicy;
