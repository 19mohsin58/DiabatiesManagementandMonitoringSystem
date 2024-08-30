import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from "@mui/material";
import React, { useState } from "react";
import Inprogress from "../Components/Inprogress";
import { Add, ExpandMore, Remove } from "@mui/icons-material";

const QuestionAsnwers = ({ setFaq, item, index, faq }) => {
    return (
        <Box sx={{ width: '100%', margin: "0 auto", }}>
            <Accordion
                defaultExpanded={item.open}
                onChange={() => {
                    const shallowCopy = faq.map((item) => item)
                    shallowCopy[index].open = shallowCopy[index].open ? false : true
                    setFaq(shallowCopy)
                }}
                sx={{ border: item.open ? '1px solid #0065D7' : '1px solid #dbdbdb', background: item.open ? '#e8f1fa' : '#fbfbfb', boxShadow: 'none', borderRadius: '8px' }}>
                <AccordionSummary
                    expandIcon={item.open ? <Remove sx={{ color: '#0065D7' }} /> : <Add />}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                >
                    <Typography sx={{ color: item.open ? '#0065D7' : '001B58', fontSize: '16px', fontWeight: 'bold' }}>
                        {item.question}
                    </Typography>
                </AccordionSummary>
                <AccordionDetails>
                    <Typography sx={{ color: '#001B58', fontSize: '15px' }}>
                        {item.answer}
                    </Typography>
                </AccordionDetails>
            </Accordion>
        </Box>
    );
};


function FAQs({ screenHeight }) {

    const [faq, setFaq] = useState([{
        question: (
            <>
                ¿Cuáles son los tipos de <a href="https://coco-cambios.web.app" style={{ fontWeight: 'bold', color: '#0065D7', textDecoration: 'none' }}>cambios</a> que utilizan y cómo se determinan?
            </>
        ),
        answer: (
            <>
                Solo hacemos remesas de Europa a Latinoamérica (por ahora), no vendemos ni compramos; recibimos Euros y entregamos divisas dependiendo del país de Latinoamérica donde se necesite el dinero.
            </>
        ),
        open: true,
    },
    {
        question: (
            <>
                ¿Cuáles son las tarifas y comisiones asociadas a las transacciones?
            </>
        ),
        answer: "Las comisiones están incluidas en la tasa que proporcionamos; por ejemplo, si la tasa de Europa a Venezuela es 39.05, se multiplica la cantidad de euros por la tasa y el resultado son los bolívares a recibir.",
        open: false,
    },
    {
        question: (
            <>
                ¿Cuáles son los métodos de pago aceptados?
            </>
        ),
        answer: "**R:** Por ahora solo aceptamos transferencias SEPA (transferencias europeas). En el futuro, recibiremos efectivo, pero actualmente no contamos con la logística en Madrid.",
        open: false,
    },
    {
        question: "¿Cuánto tiempo tardan las transacciones en procesarse?",
        answer: "Aproximadamente entre 5 y 10 minutos.",
        open: false,
    },
    {
        question: (
            <>
                ¿Puedo cancelar o modificar una transacción una vez iniciada?
            </>
        ),
        answer: "No hacemos reembolsos. Debes estar seguro de hacer la remesa y la cantidad exacta para evitar inconvenientes. La única modificación posible es enviar el resto del dinero para completar la divisa en el país de destino si faltó alguna cantidad, pero no hacemos devoluciones.",
        open: false,
    },
    {
        question: (
            <>
                ¿Ofrecen algún tipo de seguro o garantía para las transacciones?
            </>
        ),
        answer: "Hay que tener en cuenta que los bancos a veces tienen demoras y errores en el sistema. Entregamos la divisa en el país de destino cuando tengamos el dinero en nuestra cuenta; una vez recibido el monto exacto, la operación está 100% segura.",
        open: false,
    },
    {
        question: (
            <>
                ¿Cuáles son los requisitos para identificación y verificación de clientes?
            </>
        ),
        answer: "Montos menores a 200€ no requieren verificación. Para montos mayores a 200€, debemos validar la identidad del titular con su documento mediante una selfie o videollamada con nuestro equipo de soporte.",
        open: false,
    },
    ])


    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '-7%', lg: '-7%', md: '-7%', sm: '0%', xs: '0%' }, left: { xl: '6%', lg: '6%', md: '6%', sm: '3%', xs: '3%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: { xl: 'row', lg: 'row', md: 'row', sm: 'column', xs: 'column' }, padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', gap: '1.5rem' }}>
                <Box sx={{ width: { xl: '35%', lg: '35%', md: '35%', sm: '100%', xs: '100%' }, display: 'flex', flexDirection: 'column', gap: '1.5rem', background: { xl: 'none', lg: 'none', md: 'none', sm: 'none', xs: 'none', borderRadius: '0px' } }}>
                    <Typography sx={{ color: '#001B58', fontSize: '35px', fontWeight: 'bolder' }}>Preguntas<br /><span style={{ color: '#0065D7', fontSize: '35px', }}> Frecuentes</span> </Typography>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>
                </Box>

                <Box sx={{ width: { xl: '63%', lg: '63%', md: '63%', sm: '100%', xs: '100%' }, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {
                        Array.isArray(faq) && faq.length &&
                        faq.map((item, index) => {
                            return <QuestionAsnwers faq={faq} item={item} index={index} setFaq={setFaq} />
                        })
                    }


                </Box>

            </Box>

        </Box>
    )
}

export default FAQs