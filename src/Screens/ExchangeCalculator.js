import { Autocomplete, Box, Button, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { Notifications, ReportOutlined, AccessTime, StickyNote2 } from "@mui/icons-material"; // Imported relevant icons
import Avatar from '@mui/material/Avatar'; // Kept Avatar import, though not used, in case you need it later.

function GlucoseLogForm({ screenSize }) {
    // Dummy options for demonstration
    const readingTypes = ['Fasting', 'Before Meal', '1 Hour After Meal', '2 Hours After Meal', 'Before Bed'];
    const glucoseUnits = ['mg/dL', 'mmol/L'];

    return (
        <Box
            id="features"
            sx={{
                width: '100%',
                background: '#fff',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                position: 'relative',
                paddingTop: '5rem'
            }}
        >
            {/* Decorative Element */}
            <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: { xl: '8%', lg: '8%', md: '-3%', sm: '0%', xs: '0%' }, left: { xl: '6%', lg: '6%', md: '6%', sm: '3%', xs: '3%' }, backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 1 }} />

            {/* Main Form Content */}
            <Box sx={{ width: '85%', display: 'flex', flexDirection: 'column', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', margin: '0 auto', alignItems: 'center', gap: '1.5rem', zIndex: 2 }}>

                {/* Title and Description */}
                <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
                    <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bolder' }}>Record Your Blood Sugar 🩸</Typography>
                    <Typography sx={{ color: '#001B58', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>
                        Enter your current glucose reading, select the reading context, and add any important notes for your health records.
                    </Typography>
                </Box>

                <Box sx={{ width: '100%', display: 'flex', flexDirection: "column", gap: '1rem', alignItems: 'center', marginTop: '1rem' }}>

                    {/* INPUT ROW 1: Reading Type & Unit */}
                    <Box sx={{ width: '100%', display: 'flex', flexDirection: { xl: 'row', lg: 'row', md: 'row', sm: 'column', xs: 'column' }, justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>

                        {/* INPUT 1: Reading Type Selector */}
                        <Box sx={{ width: screenSize > 900 ? '47%' : '100%', display: 'flex', flexDirection: "column", alignItems: screenSize > 900 ? 'flex-end' : 'center', gap: '1rem' }}>
                            <Typography sx={{ color: '#001B58', fontWeight: 'bold', width: '100%', textAlign: screenSize > 900 ? 'left' : 'center' }}>Reading Context:</Typography>
                            <Autocomplete
                                id="reading-type"
                                options={readingTypes}
                                defaultValue={readingTypes[0]}
                                includeInputInList
                                getOptionLabel={(option) => option}
                                sx={{ width: '100%' }} // Use full width for clarity
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Select Type"
                                        variant="outlined"
                                        InputProps={{
                                            ...params.InputProps,
                                            // InputAdornment for Icon
                                            startAdornment: (<Notifications position="start" sx={{ color: '#0065D7' }} />),
                                        }}
                                    />
                                )}
                            />
                        </Box>

                        {/* Separator (Vertical for Desktop, Sync Icon for Mobile) */}
                        {screenSize > 900 && <Box sx={{ width: '2px', background: '#0065D7', height: '100px' }} />}
                        {screenSize < 900 && <Notifications sx={{ color: '#0065D7', transform: 'rotate(0deg)' }} />}


                        {/* INPUT 2: Unit Selector */}
                        <Box sx={{ width: screenSize > 900 ? '47%' : '100%', display: 'flex', flexDirection: "column", alignItems: screenSize > 900 ? 'flex-start' : 'center', gap: '1rem' }}>
                            <Typography sx={{ color: '#001B58', fontWeight: 'bold', width: '100%', textAlign: screenSize > 900 ? 'left' : 'center' }}>Unit of Measure:</Typography>
                            <Autocomplete
                                id="glucose-unit"
                                options={glucoseUnits}
                                defaultValue={glucoseUnits[0]}
                                includeInputInList
                                getOptionLabel={(option) => option}
                                sx={{ width: '100%' }} // Use full width for clarity
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Select Unit"
                                        variant="outlined"
                                        InputProps={{
                                            ...params.InputProps,
                                            startAdornment: (<ReportOutlined position="start" sx={{ color: '#0065D7' }} />),
                                        }}
                                    />
                                )}
                            />
                        </Box>
                    </Box>

                    {/* INPUT ROW 2: Glucose Value & Notes/Time */}
                    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xl: 'row', lg: 'row', md: 'row', sm: 'column', xs: 'column' }, gap: '1.5rem' }}>

                        {/* INPUT 3: Glucose Reading Value */}
                        <Box sx={{ width: screenSize > 900 ? '47%' : '100%', display: 'flex', flexDirection: "column", alignItems: screenSize > 900 ? 'flex-end' : 'center', gap: '1rem' }}>
                            <Typography sx={{ color: '#001B58', fontWeight: 'bold', width: '100%', textAlign: screenSize > 900 ? 'left' : 'center' }}>Your Reading (Value):</Typography>
                            <TextField
                                type="number"
                                placeholder="Enter Glucose Value"
                                InputProps={{
                                    startAdornment: (<Typography position="start" sx={{ color: '#0065D7', fontWeight: 'bold' }}>VALUE</Typography>),
                                }}
                                sx={{ width: '100%' }}
                            />
                        </Box>

                        {/* Separator (Desktop) */}
                        {screenSize > 900 && <Box sx={{ width: '2px', background: '#0065D7', height: '100px' }} />}

                        {/* INPUT 4: Notes/Time Field */}
                        <Box sx={{ width: screenSize > 900 ? '47%' : '100%', display: 'flex', flexDirection: "column", alignItems: screenSize > 900 ? 'flex-start' : 'center', gap: '1rem' }}>
                            <Typography sx={{ color: '#001B58', fontWeight: 'bold', width: '100%', textAlign: screenSize > 900 ? 'left' : 'center' }}>Notes / Time:</Typography>
                            <TextField
                                type="text"
                                placeholder="e.g., Feeling stressed, 10:30 AM"
                                InputProps={{
                                    startAdornment: (<StickyNote2 position="start" sx={{ color: '#0065D7' }} />),
                                }}
                                sx={{ width: '100%' }}
                            />
                        </Box>
                    </Box>

                    {/* Action Button and Status */}
                    <Box sx={{ width: '100%', display: 'flex', flexDirection: "column", alignItems: 'center', gap: '1rem', marginTop: '2rem' }}>
                        <button
                            style={{
                                width: screenSize > 900 ? '50%' : '70%',
                                padding: '15px 2px',
                                border: 'none',
                                background: '#0065D7',
                                color: '#fff',
                                borderRadius: '20px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            Log Reading
                        </button>

                        {/* Status/Reminder Box */}
                        <Box sx={{
                            width: { xl: '30%', lg: '35%', md: '40%', sm: '50%', xs: '70%' },
                            background: '#e8f1fa',
                            borderRadius: '5px',
                            display: 'flex',
                            flexDirection: "column",
                            alignItems: 'center',
                            padding: '1rem 0px'
                        }}>
                            <Typography sx={{ fontWeight: 'bold', color: '#001B58', fontSize: '16px' }}>Next Check Reminder</Typography>
                            <Typography sx={{ color: '#0065D7', fontWeight: 'bold', fontSize: '17px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <AccessTime /> 10:00 AM (Before Lunch)
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}

export default GlucoseLogForm;