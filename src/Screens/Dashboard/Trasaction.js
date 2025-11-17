import { Autocomplete, Box, Button, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { Bloodtype, Fastfood, Save } from "@mui/icons-material";
import { LineChart } from "./Start"; 

// NOTE: Ensure your LineChart in Start.js has been correctly updated to BloodGlucoseChart.

function NewLogForm() {
    const [logType, setLogType] = useState('Glucose'); 
    
    // --- 1. STATE FOR FORM DATA ---
    const [formData, setFormData] = useState({
        // Shared Fields
        timestamp: new Date().toISOString().slice(0, 16), // Default to current date/time
        // Glucose Fields
        glucoseValue: '',
        glucoseUnit: 'mg/dL',
        glucoseContext: 'Fasting',
        glucoseNotes: '',
        // Meal Fields
        mealType: 'Lunch',
        foodDescription: '',
        carbohydrates: '',
    });

    // --- 2. STATE FOR VALIDATION/ERRORS ---
    const [errors, setErrors] = useState({});

    // Options for Autocompletes
    const glucoseContexts = ['Fasting', 'Before Breakfast', '2 Hours Post-Breakfast', 'Before Lunch', '2 Hours Post-Lunch', 'Bedtime', 'Other'];
    const glucoseUnits = ['mg/dL', 'mmol/L'];
    const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

    // --- 3. UNIVERSAL CHANGE HANDLER ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error upon changing the field
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };
    
    // Handler for Autocomplete (selects an option)
    const handleSelectChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // --- 4. VALIDATION FUNCTION ---
    const validate = () => {
        const newErrors = {};
        let isValid = true;

        if (logType === 'Glucose') {
            if (!formData.glucoseValue || isNaN(formData.glucoseValue) || formData.glucoseValue <= 0) {
                newErrors.glucoseValue = 'Glucose reading is required and must be a number.';
                isValid = false;
            }
        } else if (logType === 'Meal') {
            if (!formData.foodDescription.trim()) {
                newErrors.foodDescription = 'Food description or API search is required.';
                isValid = false;
            }
            if (!formData.carbohydrates || isNaN(formData.carbohydrates)) {
                newErrors.carbohydrates = 'Carbohydrates (g) are required.';
                isValid = false;
            }
        }
        
        setErrors(newErrors);
        return isValid;
    };

    // --- 5. SUBMISSION HANDLER ---
    const handleSubmit = () => {
        if (!validate()) {
            console.error("Validation failed. Check errors:", errors);
            return;
        }

        const logEntry = {
            // NOTE: Replace 'USER_ID_PLACEHOLDER' with the actual logged-in user's ID
            patientId: 'USER_ID_PLACEHOLDER',
            logType: logType,
            timestamp: formData.timestamp,
            
            // Log-specific data structure
            data: logType === 'Glucose' ? {
                readingValue: parseFloat(formData.glucoseValue),
                readingUnit: formData.glucoseUnit,
                readingContext: formData.glucoseContext,
                notes: formData.glucoseNotes
            } : {
                mealType: formData.mealType,
                foodDescription: formData.foodDescription,
                carbohydrates: parseFloat(formData.carbohydrates)
                // In a real app, calculate calories/fat using Nutritionix here.
            }
        };

        console.log("Submitting Log Entry to Backend API:", logEntry);
        
        // *******************************************************************
        // NEXT STEP: Implement Fetch/Axios POST request to your Spring Boot 
        // Controller endpoint (e.g., POST /api/v1/logs/submit) here.
        // *******************************************************************

        // Clear the form after (simulated) successful submission
        // setFormData(initial state) 
    };


    return (
        <Box sx={{ width: '94.5%', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem', marginBottom: '1rem' }}>
            
            {/* 1. CHART: Recent Glucose Trend for Context */}
            <Box sx={{ width: '97%', background: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1rem 1rem', borderRadius: '7px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                <Typography sx={{ fontSize: '18px', color: '#637082', fontWeight: "600" }}>Recent Blood Glucose History (Last 24 Hrs)</Typography>
                <LineChart /> 
            </Box>

            {/* 2. LOGGING FORM CONTAINER */}
            <Box sx={{ width: '97%', background: '#fff', display: 'flex', flexDirection: 'row', padding: '1rem 1rem', borderRadius: '7px', justifyContent: 'space-between', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                
                {/* Left Side: Title and Log Type Selector */}
                <Box sx={{ width: '34%', position: 'relative', marginLeft: '1.5rem' }}>
                    <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bolder' }}>New Health</Typography>
                    <Typography sx={{ color: '#0065D7', fontSize: '30px', fontWeight: 'bolder' }}>Log Entry</Typography>
                    <Typography sx={{ color: 'GrayText', fontSize: { xl: '15px', lg: '14px', md: '13.5px', sm: '14px', xs: '14px' } }}>
                        Record your latest blood sugar readings, meal details, or medication intake for accurate monitoring.
                    </Typography>
                    
                    {/* Log Type Toggle Buttons */}
                    <Box sx={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                        <Button 
                            onClick={() => setLogType('Glucose')}
                            variant={logType === 'Glucose' ? 'contained' : 'outlined'}
                            startIcon={<Bloodtype />}
                            sx={{ borderRadius: '20px' }}
                        >
                            Glucose
                        </Button>
                        <Button 
                            onClick={() => setLogType('Meal')}
                            variant={logType === 'Meal' ? 'contained' : 'outlined'}
                            startIcon={<Fastfood />}
                            sx={{ borderRadius: '20px' }}
                        >
                            Meal
                        </Button>
                    </Box>
                    
                    {/* Decorative Circle (Maintain original styling) */}
                    <Box sx={{ width: '180px', height: '180px', position: 'absolute', top: '1%', left: '0%', backgroundColor: '#0065D7', borderRadius: '50%', opacity: '0.1', zIndex: 999 }} />
                </Box>

                {/* Right Side: Dynamic Form Fields */}
                <Box sx={{ width: '60%', display: 'flex', flexDirection: "column", gap: '1.5rem', zIndex: 1000 }}>
                    
                    {/* ALWAYS VISIBLE: Date and Time Input */}
                    <Box sx={{ width: '100%' }}>
                        <Typography sx={{ marginBottom: '5px', fontWeight: 'bold' }}>Date & Time of Reading/Meal</Typography>
                        <TextField 
                            type="datetime-local" 
                            name="timestamp"
                            value={formData.timestamp}
                            onChange={handleChange}
                            fullWidth 
                        />
                    </Box>


                    {logType === 'Glucose' ? (
                        /* --- Glucose Logging Fields --- */
                        <>
                            {/* Row 1: Value and Unit */}
                            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                                
                                {/* Input 1: Glucose Value */}
                                <Box sx={{ width: '50%' }}>
                                    <Typography sx={{ marginBottom: '5px', fontWeight: 'bold' }}>Reading Value</Typography>
                                    <TextField 
                                        type="number" 
                                        name="glucoseValue"
                                        placeholder="e.g., 125" 
                                        value={formData.glucoseValue}
                                        onChange={handleChange}
                                        error={!!errors.glucoseValue}
                                        helperText={errors.glucoseValue}
                                        fullWidth
                                    />
                                </Box>
                                
                                {/* Input 2: Unit Selector */}
                                <Box sx={{ width: '50%' }}>
                                    <Typography sx={{ marginBottom: '5px', fontWeight: 'bold' }}>Unit</Typography>
                                    <Autocomplete
                                        options={glucoseUnits}
                                        value={formData.glucoseUnit}
                                        onChange={(e, value) => handleSelectChange('glucoseUnit', value)}
                                        getOptionLabel={(option) => option}
                                        renderInput={(params) => <TextField {...params} placeholder="Unit" />}
                                        fullWidth
                                    />
                                </Box>
                            </Box>
                            
                            {/* Row 2: Context and Notes */}
                            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                                
                                {/* Input 3: Reading Context */}
                                <Box sx={{ width: '50%' }}>
                                    <Typography sx={{ marginBottom: '5px', fontWeight: 'bold' }}>Context</Typography>
                                    <Autocomplete
                                        options={glucoseContexts}
                                        value={formData.glucoseContext}
                                        onChange={(e, value) => handleSelectChange('glucoseContext', value)}
                                        getOptionLabel={(option) => option}
                                        renderInput={(params) => <TextField {...params} placeholder="Fasting, Post-Meal, etc." />}
                                        fullWidth
                                    />
                                </Box>
                                
                                {/* Input 4: Notes */}
                                <Box sx={{ width: '50%' }}>
                                    <Typography sx={{ marginBottom: '5px', fontWeight: 'bold' }}>Notes/Feeling</Typography>
                                    <TextField 
                                        type="text" 
                                        name="glucoseNotes"
                                        placeholder="e.g., Stressed, exercised" 
                                        value={formData.glucoseNotes}
                                        onChange={handleChange}
                                        fullWidth
                                    />
                                </Box>
                            </Box>
                        </>
                    ) : (
                        /* --- Meal Logging Fields --- */
                        <>
                            {/* Row 1: Meal Type and Food Search */}
                            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                                
                                {/* Input 1: Meal Type */}
                                <Box sx={{ width: '40%' }}>
                                    <Typography sx={{ marginBottom: '5px', fontWeight: 'bold' }}>Meal Type</Typography>
                                    <Autocomplete
                                        options={mealTypes}
                                        value={formData.mealType}
                                        onChange={(e, value) => handleSelectChange('mealType', value)}
                                        getOptionLabel={(option) => option}
                                        renderInput={(params) => <TextField {...params} placeholder="Meal Type" />}
                                        fullWidth
                                    />
                                </Box>
                                
                                {/* Input 2: Food Search (using Nutritionix API) */}
                                <Box sx={{ width: '60%' }}>
                                    <Typography sx={{ marginBottom: '5px', fontWeight: 'bold' }}>Food Search / Description</Typography>
                                    <TextField 
                                        type="text" 
                                        name="foodDescription"
                                        placeholder="e.g., 1 chicken breast, 1 cup rice" 
                                        value={formData.foodDescription}
                                        onChange={handleChange}
                                        error={!!errors.foodDescription}
                                        helperText={errors.foodDescription}
                                        fullWidth
                                    />
                                </Box>
                            </Box>

                            {/* Row 2: Carbs and Time */}
                            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                                
                                {/* Input 3: Estimated Carbs */}
                                <Box sx={{ width: '48%' }}>
                                    <Typography sx={{ marginBottom: '5px', fontWeight: 'bold' }}>Carbohydrates (grams)</Typography>
                                    <TextField 
                                        type="number" 
                                        name="carbohydrates"
                                        placeholder="Estimated Carbs" 
                                        value={formData.carbohydrates}
                                        onChange={handleChange}
                                        error={!!errors.carbohydrates}
                                        helperText={errors.carbohydrates}
                                        fullWidth
                                    />
                                </Box>
                                
                                {/* Placeholder for other nutrition data (Calories, Fat, etc.) */}
                                <Box sx={{ width: '48%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: '8px' }}>
                                    <Typography variant="body2" sx={{ color: 'GrayText' }}>
                                        *Calories/Fat calculated after submission (API integration)
                                    </Typography>
                                </Box>
                            </Box>
                        </>
                    )}
                    
                    {/* Action Button */}
                    <Box sx={{width:'100%', marginTop: '1rem'}}>
                        <button 
                            onClick={handleSubmit}
                            style={{
                                width:'50%', 
                                padding:'15px 2px', 
                                border:'none', 
                                background:'#0065D7', 
                                color:'#fff', 
                                borderRadius:'20px', 
                                cursor:'pointer', 
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px'
                            }}
                        >
                            <Save /> Save Log
                        </button>
                    </Box>
                </Box>
            </Box>

        </Box>
    );
}

export default NewLogForm;