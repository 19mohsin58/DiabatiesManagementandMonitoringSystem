import { Box, TextField, Typography, Grid, Button, Switch, FormControlLabel, Card, CardContent, Divider, Select, MenuItem } from "@mui/material";
import React, { useState } from "react";
import { Notifications, Share, Settings, AccessTime, Save, Edit, Science } from "@mui/icons-material";
import { styled } from '@mui/material/styles';

// --- MOCK DATA ---
const MOCK_SETTINGS = {
    // Notification Settings
    alertHighGlucose: true,
    alertLowGlucose: true,
    medicationReminders: true,
    checkupReminders: true,
    // Data Sharing Settings
    shareWithDoctor: true,
    supervisorId: 'DR-SMITH-101',
    // Preferences
    glucoseUnit: 'mg/dL', // Options: 'mg/dL', 'mmol/L'
    timeFormat: '24hr',   // Options: '12hr', '24hr'
};

const UserSettings = styled(Box)(({ theme }) => ({
    width: '94.5%', 
    padding: '1.5rem', 
    marginTop: '1.5rem', 
    marginBottom: '1rem',
    background: '#fff', 
    borderRadius: '7px', 
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
}));


function SettingsManagement() {
    const [settingsData, setSettingsData] = useState(MOCK_SETTINGS);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Handler for text/select/switch changes
    const handleChange = (e) => {
        const { name, value, checked, type } = e.target;
        
        setSettingsData(prev => ({ 
            ...prev, 
            [name]: type === 'checkbox' ? checked : value 
        }));
    };

    // Handler for saving changes (Simulated Backend interaction)
    const handleSave = () => {
        setIsSaving(true);
        setIsEditing(false);

        console.log("Saving updated settings to backend:", settingsData);
        
        // *** NEXT STEP: Implement API CALL HERE *** // Example: axios.put('/api/v1/user/settings', settingsData)

        setTimeout(() => {
            setIsSaving(false);
            alert("Settings updated successfully!");
        }, 1000);
    };

    const isDisabled = !isEditing || isSaving;

    return (
        <UserSettings>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography sx={{ color: '#001B58', fontSize: '30px', fontWeight: 'bold' }}>
                    <Settings sx={{ mr: 1, color: '#0065D7' }} /> Account Settings
                </Typography>
                <Button
                    variant={isEditing ? 'contained' : 'outlined'}
                    onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    disabled={isSaving}
                    startIcon={isEditing ? <Save /> : <Edit />}
                    sx={{ borderRadius: '20px', padding: '10px 20px', fontWeight: 'bold' }}
                >
                    {isSaving ? 'Saving...' : isEditing ? 'Save Settings' : 'Edit Settings'}
                </Button>
            </Box>

            <Grid container spacing={4}>
                
                {/* COLUMN 1: NOTIFICATIONS & REMINDERS */}
                <Grid item xs={12} md={6}>
                    <Card variant="outlined" sx={{ p: 2 }}>
                        <Typography variant="h6" sx={{ color: '#0065D7', fontWeight: 'bold', mb: 2 }}>
                            <Notifications sx={{ mr: 1, fontSize: '20px' }} /> Notification Preferences
                        </Typography>
                        <Divider sx={{ mb: 2 }} />

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={settingsData.alertHighGlucose}
                                        onChange={handleChange}
                                        name="alertHighGlucose"
                                        disabled={isDisabled}
                                    />
                                }
                                label="Alert me for high glucose readings"
                            />
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={settingsData.alertLowGlucose}
                                        onChange={handleChange}
                                        name="alertLowGlucose"
                                        disabled={isDisabled}
                                    />
                                }
                                label="Alert me for low glucose readings"
                            />
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={settingsData.medicationReminders}
                                        onChange={handleChange}
                                        name="medicationReminders"
                                        disabled={isDisabled}
                                    />
                                }
                                label="Enable medication dosage reminders"
                            />
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={settingsData.checkupReminders}
                                        onChange={handleChange}
                                        name="checkupReminders"
                                        disabled={isDisabled}
                                    />
                                }
                                label="Enable log checkup reminders (daily/hourly)"
                            />
                        </Box>
                    </Card>
                </Grid>
                
                {/* COLUMN 2: DATA SHARING & FORMAT */}
                <Grid item xs={12} md={6}>
                    <Card variant="outlined" sx={{ p: 2 }}>
                        <Typography variant="h6" sx={{ color: '#0065D7', fontWeight: 'bold', mb: 2 }}>
                            <Share sx={{ mr: 1, fontSize: '20px' }} /> Data Sharing & Formats
                        </Typography>
                        <Divider sx={{ mb: 2 }} />

                        {/* Data Sharing Toggle */}
                        <Box sx={{ mb: 3 }}>
                            <FormControlLabel
                                control={
                                    <Switch
                                        checked={settingsData.shareWithDoctor}
                                        onChange={handleChange}
                                        name="shareWithDoctor"
                                        disabled={isDisabled}
                                    />
                                }
                                label={
                                    <Typography fontWeight="bold">
                                        Share data with Supervising Doctor
                                    </Typography>
                                }
                            />
                            <Typography variant="body2" color="GrayText" sx={{ ml: 4, mt: 0.5 }}>
                                Your doctor (ID: {settingsData.supervisorId}) can view reports when this is enabled.
                            </Typography>
                        </Box>

                        {/* Glucose Unit Format */}
                        <Box sx={{ mb: 3 }}>
                            <Typography sx={{ fontWeight: 'bold', mb: 1, display: 'flex', alignItems: 'center' }}>
                                <Science sx={{ mr: 1 }} fontSize="small" /> Glucose Unit Format
                            </Typography>
                            <Select
                                value={settingsData.glucoseUnit}
                                onChange={handleChange}
                                name="glucoseUnit"
                                disabled={isDisabled}
                                fullWidth
                                size="small"
                            >
                                <MenuItem value={'mg/dL'}>mg/dL (Milligrams per deciliter)</MenuItem>
                                <MenuItem value={'mmol/L'}>mmol/L (Millimoles per liter)</MenuItem>
                            </Select>
                        </Box>

                        {/* Time Format */}
                        <Box>
                            <Typography sx={{ fontWeight: 'bold', mb: 1, display: 'flex', alignItems: 'center' }}>
                                <AccessTime sx={{ mr: 1 }} fontSize="small" /> Time Format
                            </Typography>
                            <Select
                                value={settingsData.timeFormat}
                                onChange={handleChange}
                                name="timeFormat"
                                disabled={isDisabled}
                                fullWidth
                                size="small"
                            >
                                <MenuItem value={'12hr'}>12-Hour (AM/PM)</MenuItem>
                                <MenuItem value={'24hr'}>24-Hour</MenuItem>
                            </Select>
                        </Box>
                    </Card>
                </Grid>
            </Grid>

            {/* Save Button for Mobile/Large forms */}
            {isEditing && (
                <Box sx={{ textAlign: 'center', mt: 3 }}>
                    <Button
                        variant="contained"
                        onClick={handleSave}
                        disabled={isSaving}
                        startIcon={<Save />}
                        sx={{ borderRadius: '20px', padding: '12px 30px', fontWeight: 'bold', width: { xs: '100%', sm: '50%', md: '30%' } }}
                    >
                        {isSaving ? 'Saving...' : 'Save All Changes'}
                    </Button>
                </Box>
            )}
        </UserSettings>
    );
}

export default SettingsManagement;