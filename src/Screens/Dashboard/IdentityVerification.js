import { Box, TextField, Typography, Grid, Button, Autocomplete, Card, CardContent } from "@mui/material";
import React, { useState } from "react";
import { Person, Mail, Phone, Cake, MedicalServices, Save, Edit, SupervisorAccount } from "@mui/icons-material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

// --- MOCK DATA ---
const MOCK_USER_DATA = {
    firstName: 'Ahmed',
    lastName: 'Khan',
    email: 'ahmed.khan@example.com',
    phone: '+923029721457',
    dateOfBirth: dayjs('1995-05-15'),
    role: 'Patient', // Can be 'Patient' or 'Doctor'
    diabetesType: 'Type 2',
    hba1cGoal: 7.0,
    timeInRangeTarget: 70, // %
    supervisorName: 'Dr. Rahat Ali Khan', // Example Doctor
    supervisorId: '2K22-SWE-06', // Example ID
};

const diabetesTypes = ['Type 1', 'Type 2', 'Gestational', 'Pre-Diabetic', 'Other'];
const userRoles = ['Patient', 'Doctor/Clinician'];


function UserProfile() {
    const [userData, setUserData] = useState(MOCK_USER_DATA);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Handler for general input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserData(prev => ({ ...prev, [name]: value }));
    };

    // Handler for DatePicker changes
    const handleDateChange = (date) => {
        setUserData(prev => ({ ...prev, dateOfBirth: date }));
    };

    // Handler for Autocomplete (selects an option)
    const handleSelectChange = (name, value) => {
        setUserData(prev => ({ ...prev, [name]: value }));
    };

    // Handler for saving changes (Simulated Backend interaction)
    const handleSave = () => {
        setIsSaving(true);
        setIsEditing(false); // Disable editing immediately

        console.log("Saving updated user data to backend:", userData);
        
        // *** NEXT STEP: Implement API CALL HERE *** // Example: axios.put('/api/v1/user/profile', userData)

        setTimeout(() => {
            setIsSaving(false);
            alert("Profile updated successfully!");
        }, 1000);
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{ width: '94.5%', display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: "1.5rem", marginBottom: "1rem" }}>
                
                {/* Header and Action Button */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem' }}>
                    <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bold' }}>
                        {userData.role} Profile & Settings
                    </Typography>
                    <Button
                        variant={isEditing ? 'contained' : 'outlined'}
                        onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                        disabled={isSaving}
                        startIcon={isEditing ? <Save /> : <Edit />}
                        sx={{ borderRadius: '20px', padding: '10px 20px', fontWeight: 'bold' }}
                    >
                        {isSaving ? 'Saving...' : isEditing ? 'Save Changes' : 'Edit Profile'}
                    </Button>
                </Box>

                <Grid container spacing={3} sx={{ padding: '0 1rem' }}>
                    
                    {/* LEFT COLUMN: Personal and Role Information (50%) */}
                    <Grid item xs={12} md={6}>
                        <Card sx={{ padding: '1.5rem', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                            <Typography variant="h6" sx={{ color: '#0065D7', fontWeight: 'bold', mb: 2 }}>Personal Information</Typography>

                            <Grid container spacing={2}>
                                {/* First Name */}
                                <Grid item xs={12} sm={6}>
                                    <TextField 
                                        label="First Name" 
                                        name="firstName" 
                                        value={userData.firstName} 
                                        onChange={handleChange} 
                                        disabled={!isEditing} 
                                        fullWidth 
                                        InputProps={{ startAdornment: <Person sx={{ color: 'rgba(0,0,0,0.4)', mr: 1 }} /> }}
                                    />
                                </Grid>
                                {/* Last Name */}
                                <Grid item xs={12} sm={6}>
                                    <TextField 
                                        label="Last Name" 
                                        name="lastName" 
                                        value={userData.lastName} 
                                        onChange={handleChange} 
                                        disabled={!isEditing} 
                                        fullWidth 
                                    />
                                </Grid>
                                
                                {/* Email */}
                                <Grid item xs={12}>
                                    <TextField 
                                        label="Email Address (Login ID)" 
                                        name="email" 
                                        value={userData.email} 
                                        disabled 
                                        fullWidth 
                                        InputProps={{ startAdornment: <Mail sx={{ color: 'rgba(0,0,0,0.4)', mr: 1 }} /> }}
                                    />
                                </Grid>

                                {/* Phone */}
                                <Grid item xs={12} sm={6}>
                                    <TextField 
                                        label="Phone Number" 
                                        name="phone" 
                                        value={userData.phone} 
                                        onChange={handleChange} 
                                        disabled={!isEditing} 
                                        fullWidth 
                                        InputProps={{ startAdornment: <Phone sx={{ color: 'rgba(0,0,0,0.4)', mr: 1 }} /> }}
                                    />
                                </Grid>
                                
                                {/* Date of Birth */}
                                <Grid item xs={12} sm={6}>
                                    <DatePicker
                                        label="Date of Birth"
                                        value={userData.dateOfBirth}
                                        onChange={handleDateChange}
                                        disabled={!isEditing}
                                        renderInput={(params) => <TextField {...params} fullWidth />}
                                    />
                                </Grid>
                                
                                {/* User Role Selector */}
                                <Grid item xs={12}>
                                    <Autocomplete
                                        options={userRoles}
                                        value={userData.role}
                                        onChange={(e, value) => handleSelectChange('role', value)}
                                        disabled={!isEditing}
                                        renderInput={(params) => <TextField {...params} label="User Role" />}
                                    />
                                </Grid>
                            </Grid>
                        </Card>
                    </Grid>
                    
                    {/* RIGHT COLUMN: DMMS Settings and Goals (50%) */}
                    <Grid item xs={12} md={6}>
                        <Card sx={{ padding: '1.5rem', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                            <Typography variant="h6" sx={{ color: '#0065D7', fontWeight: 'bold', mb: 2 }}>DMMS Management Goals</Typography>
                            
                            <Grid container spacing={2}>
                                {/* Diabetes Type */}
                                <Grid item xs={12}>
                                    <Autocomplete
                                        options={diabetesTypes}
                                        value={userData.diabetesType}
                                        onChange={(e, value) => handleSelectChange('diabetesType', value)}
                                        disabled={!isEditing}
                                        renderInput={(params) => <TextField {...params} label="Diabetes Type" InputProps={{ ...params.InputProps, startAdornment: <MedicalServices sx={{ color: 'rgba(0,0,0,0.4)', mr: 1 }} /> }} />}
                                    />
                                </Grid>

                                {/* HbA1c Goal */}
                                <Grid item xs={12} sm={6}>
                                    <TextField 
                                        label="HbA1c Goal (%)" 
                                        name="hba1cGoal" 
                                        value={userData.hba1cGoal} 
                                        onChange={handleChange} 
                                        type="number"
                                        disabled={!isEditing} 
                                        fullWidth 
                                    />
                                </Grid>
                                
                                {/* Time In Range Target */}
                                <Grid item xs={12} sm={6}>
                                    <TextField 
                                        label="Time In Range Target (%)" 
                                        name="timeInRangeTarget" 
                                        value={userData.timeInRangeTarget} 
                                        onChange={handleChange} 
                                        type="number"
                                        disabled={!isEditing} 
                                        fullWidth 
                                    />
                                </Grid>

                                {/* Supervising Doctor Link */}
                                <Grid item xs={12}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 2, mb: 1, color: '#001B58' }}>
                                        <SupervisorAccount sx={{ mr: 1 }} /> Supervising Doctor
                                    </Typography>
                                    <Card variant="outlined" sx={{ backgroundColor: '#f9f9f9' }}>
                                        <CardContent>
                                            <Typography variant="body1">Name: **{userData.supervisorName}**</Typography>
                                            <Typography variant="body2" color="GrayText">ID: {userData.supervisorId}</Typography>
                                            {isEditing && (
                                                <Button size="small" sx={{ mt: 1 }}>Change Doctor</Button>
                                            )}
                                        </CardContent>
                                    </Card>
                                </Grid>
                            </Grid>
                        </Card>
                    </Grid>

                    {/* Final Save Button for Mobile/Large forms */}
                    {isEditing && (
                        <Grid item xs={12} sx={{ textAlign: 'center', mt: 2 }}>
                            <Button
                                variant="contained"
                                onClick={handleSave}
                                disabled={isSaving}
                                startIcon={<Save />}
                                sx={{ borderRadius: '20px', padding: '12px 30px', fontWeight: 'bold', width: { xs: '100%', sm: '50%', md: '30%' } }}
                            >
                                {isSaving ? 'Saving...' : 'Save All Changes'}
                            </Button>
                        </Grid>
                    )}
                </Grid>
            </Box>
        </LocalizationProvider>
    );
}

export default UserProfile;