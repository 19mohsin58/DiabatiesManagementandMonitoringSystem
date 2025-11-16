import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from "@mui/material";
import React, { useState } from "react";
// Removed unused import: Inprogress 
import { Add, Remove } from "@mui/icons-material";

// Sub-component remains unchanged, handles the styling and state change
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

    // Content Array updated for DMMS
    const [faq, setFaq] = useState([
    {
        question: (
            <>
                What types of health metrics can I track with <a href="#" style={{ fontWeight: 'bold', color: '#0065D7', textDecoration: 'none' }}>DMMS</a>?
            </>
        ),
        answer: (
            <>
                You can track and monitor daily **Blood Glucose Levels**, **Meal/Nutritional Intake** (including carbohydrates, calories, etc.), and **Medication Schedules** (dosage and frequency).
            </>
        ),
        open: true,
    },
    {
        question: (
            <>
                How does the system calculate nutrition and food data?
            </>
        ),
        answer: "DMMS integrates with the **Nutritionix API** to access a vast database of food items and calculate their nutritional content, which is essential for accurate carbohydrate tracking.",
        open: false,
    },
    {
        question: (
            <>
                Can my doctor access my logs and reports?
            </>
        ),
        answer: "Yes. The system is designed to **generate reports and graphs for doctors** to observe trends. Patients can securely share their generated health reports and data insights with their healthcare providers.",
        open: false,
    },
    {
        question: "How do I receive reminders for medication or sugar checks?",
        answer: "The system provides automated **alerts and reminders** for medicine intake and sugar level checks. You can set custom schedules for your medications and glucose checks within the application.",
        open: false,
    },
    {
        question: (
            <>
                What happens if my glucose reading is abnormal?
            </>
        ),
        answer: "DMMS is designed to **provide alerts** for abnormal readings. If a reading falls outside your personalized target range, the system will immediately notify you, allowing for timely action.",
        open: false,
    },
    {
        question: (
            <>
                What technology is used for building DMMS?
            </>
        ),
        answer: "The project uses **React.js** for the frontend, and a **PHP (Laravel) or Node.js** backend, with **MySQL / MongoDB** for the database. We also rely on the Nutritionix API for food data.",
        open: false,
    },
    {
        question: (
            <>
                Is the system only for managing Type 2 Diabetes?
            </>
        ),
        answer: "No. While it is highly effective for Type 2 management, the system's core features—glucose logging, carb tracking, and medication reminders—are beneficial for **all types of diabetes** (Type 1, Type 2, Gestational).",
        open: false,
    },
    ])


    return (
        <Box id="faqs" sx={{ width: '100%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', paddingTop: '6rem' }}>
            {/* Decorative Element */}
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '7%', lg: '7%', md: '-7%', sm: '0%', xs: '0%' }, left: { xl: '6%', lg: '6%', md: '6%', sm: '3%', xs: '3%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }}>
            </Box>

            <Box sx={{ width: '85%', display: 'flex', flexDirection: { xl: 'row', lg: 'row', md: 'row', sm: 'column', xs: 'column' }, padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', gap: '1.5rem' }}>
                
                {/* Left Column: Title and Description */}
                <Box sx={{ width: { xl: '35%', lg: '35%', md: '35%', sm: '100%', xs: '100%' }, display: 'flex', flexDirection: 'column', gap: '1.5rem', background: { xl: 'none', lg: 'none', md: 'none', sm: 'none', xs: 'none', borderRadius: '0px' } }}>
                    <Typography sx={{ color: '#001B58', fontSize: '35px', fontWeight: 'bolder' }}>Frequently<br /><span style={{ color: '#0065D7', fontSize: '35px', }}> Asked Questions</span> </Typography>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>Find quick answers to common questions about tracking, data security, and the core features of the Diabetes Management and Monitoring System (DMMS).</Typography>
                </Box>

                {/* Right Column: FAQ Accordions */}
                <Box sx={{ width: { xl: '63%', lg: '63%', md: '63%', sm: '100%', xs: '100%' }, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {
                        Array.isArray(faq) && faq.length &&
                        faq.map((item, index) => {
                            return <QuestionAsnwers key={index} faq={faq} item={item} index={index} setFaq={setFaq} />
                        })
                    }
                </Box>

            </Box>

        </Box>
    )
}

export default FAQs