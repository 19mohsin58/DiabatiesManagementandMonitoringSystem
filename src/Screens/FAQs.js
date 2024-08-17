import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from "@mui/material";
import React, { useState } from "react";
import Inprogress from "../Components/Inprogress";
import { Add, ExpandMore, Remove } from "@mui/icons-material";

const QuestionAsnwers = ({ setFaq, item, index, faq}) => {
    return (
        <Box sx={{ width: '100%', margin: "0 auto", }}>
            <Accordion 
            defaultExpanded={item.open}
            onChange={()=>{
            const shallowCopy = faq.map((item)=> item)
            shallowCopy[index].open = shallowCopy[index].open ? false : true
            setFaq(shallowCopy)
            }}
            sx={{ border: item.open ? '1px solid #0065D7' : '1px solid #dbdbdb', background: item.open ? '#e8f1fa' : '#fbfbfb', boxShadow: 'none', borderRadius:'8px' }}>
                <AccordionSummary
                    expandIcon={item.open ? <Remove sx={{color:'#0065D7'}} /> : <Add />}
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                >
                    <Typography sx={{ color:item.open ? '#0065D7' : '001B58', fontSize: '16px', fontWeight: 'bold' }}>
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
                How can I contact <a href="https://coco-cambios.web.app" style={{ fontWeight: 'bold', color: '#0065D7', textDecoration:'none'}}>Cococambios</a>?
            </>
        ),
        answer: (
            <>
                You can reach us through our contact form on our website or by emailing us at{" "}
                <a href="mailto:info@cococambios.eu" style={{ fontWeight: 'bold', color: '#001B58',textDecoration:'none' }}>info@cococambios.eu</a>. We
                typically respond within 24 hours.
            </>
        ),
        open: true,
    },
    {
        question: (
            <>
                Can I do online payments with <a href="https://coco-cambios.web.app" style={{ fontWeight: 'bold', color: '#0065D7', textDecoration:'none' }}>Cococambios</a>?
            </>
        ),
        answer: "Explanation about online payments with Cococambios goes here.",
        open: false,
    },
    {
        question: (
            <>
                Does <a href="https://coco-cambios.web.app" style={{ fontWeight: 'bold', color: '#0065D7',textDecoration:'none' }}>Cococambios</a> offer credit card or debit card services?
            </>
        ),
        answer: "Information about credit or debit card services goes here.",
        open: false,
    },
    {
        question: "How long does it take for a transaction to be completed?",
        answer: "Details about transaction completion times go here.",
        open: false,
    },
    {
        question: (
            <>
                How can I create an account on <a href="https://coco-cambios.web.app" style={{ fontWeight: 'bold', color: '#0065D7',textDecoration:'none' }}>Cococambios</a>?
            </>
        ),
        answer: "Instructions for creating an account on Cococambios go here.",
        open: false,
    },])


    return (
        <Box sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', marginTop: '2rem' }}>
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: {xl:'-7%', lg:'-7%', md:'-7%', sm:'0%', xs:'0%'}, left: {xl:'6%', lg:'6%', md:'6%', sm:'3%', xs:'3%'}, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: {xl:'row', lg:'row', md:'row', sm:'column', xs:'column'}, padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', gap: '1.5rem' }}>
                <Box sx={{ width:  {xl:'35%', lg:'35%', md:'35%', sm:'100%', xs:'100%'}, display: 'flex', flexDirection: 'column', gap: '1.5rem', background:{xl:'none', lg:'none', md:'none', sm:'none', xs:'none', borderRadius:'0px'} }}>
                    <Typography sx={{ color: '#001B58', fontSize: '35px', fontWeight: 'bolder' }}>Frequently Asked <span style={{ color: '#0065D7', fontSize: '35px', }}>Questions</span> </Typography>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Simple Transfers, payment for utilities, functional statement and card settings for which you used to have to go to the bank branch.</Typography>
                </Box>

                <Box sx={{ width: {xl:'63%', lg:'63%', md:'63%', sm:'100%', xs:'100%'}, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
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