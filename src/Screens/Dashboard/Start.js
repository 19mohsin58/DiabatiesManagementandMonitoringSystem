import { Box, Button, Container, Grid, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import { Mail, NotificationAdd, Notifications, Person, ReportOutlined, Timeline } from "@mui/icons-material";
import Avatar from '@mui/material/Avatar';
import { useNavigate } from "react-router-dom";

// --- Chart Imports (Maintain existing structure) ---
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// --- 1. Blood Glucose Line Chart ---
const BloodGlucoseChart = () => {
    // Labels: Timepoints for daily glucose tracking (e.g., Fasting, Pre-meal, Post-meal)
    const labels = ['Fasting', 'Bkfst Post', 'Lunch Pre', 'Lunch Post', 'Dinner Pre', 'Dinner Post', 'Bedtime'];
    // Data: Simulated glucose readings (mg/dL)
    const glucoseData = [110, 155, 105, 145, 100, 160, 130]; 

    const data = {
        labels: labels,
        datasets: [
            {
                label: 'Glucose (mg/dL)',
                data: glucoseData,
                borderColor: '#0065D7',
                backgroundColor: 'rgba(0, 101, 215, 0.15)', // Light blue fill
                borderWidth: 2,
                pointBackgroundColor: 'white',
                pointBorderColor: '#001B58',
                pointHoverBackgroundColor: '#f79b4f', // Orange/Alert color for hover
                pointHoverBorderColor: '#f79b4f',
                pointRadius: 6,
                pointHoverRadius: 8
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { display: false },
            tooltip: {
                enabled: true,
                callbacks: {
                    // Custom tooltip label to show reading + unit
                    label: (context) => `Reading: ${context.raw} mg/dL` 
                },
                backgroundColor: '#0065D7', // Dark blue background
                titleColor: 'white',
                bodyColor: 'white'
            }
        },
        scales: {
            y: {
                min: 60, // Realistic minimum
                max: 250, // Realistic maximum
                title: {
                    display: true,
                    text: 'Glucose Level (mg/dL)'
                }
            },
            x: {
                title: {
                    display: true,
                    text: 'Timepoint'
                }
            }
        }
    };

    return <Line data={data} options={options} />;
};
export { BloodGlucoseChart as LineChart }; // Export under original name for compatibility

// --- 2. Dashboard Overview Component ---
function DashboardOverview({ screenHeight }) {
    const navigate = useNavigate();
    const [latestLogTime, setLatestLogTime] = useState(new Date().getHours() - 2); // Simulated data
    
    // FUNCTIONALITY EXTENSION: Check for overdue logs (simple example)
    const isLogOverdue = (lastLogHour) => {
        const currentHour = new Date().getHours();
        // Assume log is overdue if last log was more than 4 hours ago and it's not night time (e.g., 8am - 10pm)
        return (currentHour - lastLogHour > 4) && (currentHour > 8 && currentHour < 22);
    }
    
    // Placeholder for health metrics
    const todaysMetrics = {
        avgGlucose: 125, // mg/dL
        totalCarbs: 150, // grams
    };

    return (
        <Box sx={{ 
            width: '94.5%', 
            display: 'flex', 
            flexDirection: 'row', 
            flexWrap: 'wrap', 
            justifyContent: 'space-between',
            // Added margin to accommodate a potentially sticky top bar (if applied to the dashboard wrapper)
            paddingTop: '20px' 
        }}>
            
            {/* ALERT BOX 1: Missed Log Alert (Replaces Email Verification) */}
            <Box sx={{
                width: { xs: '100%', md: '45%' }, // Responsive width
                padding: '1.3rem 1rem',
                background: isLogOverdue(latestLogTime) ? '#faedbb' : '#e6fff5', // Conditional color
                borderRadius: '5px',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
                marginTop: "1.5rem"
            }}>
                <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <NotificationAdd sx={{
                        width: 35, height: 35, 
                        color: isLogOverdue(latestLogTime) ? '#f79b4f' : '#28a745'
                    }} />
                    <Typography sx={{ color: '#001B58', fontSize: '18px', fontWeight: '600' }}>
                        {isLogOverdue(latestLogTime) ? "Action Required: Log Overdue!" : "Daily Log Status: Up to Date"}
                    </Typography>
                </Box>
                <Typography sx={{ color: 'GrayText', fontSize: '13px' }}>
                    {isLogOverdue(latestLogTime) ? 
                        `Your last glucose log was recorded ${new Date().getHours() - latestLogTime} hours ago. Please log your current status to maintain accurate tracking.` :
                        "Your log is up to date! Consistent logging ensures better health reports and insights for you and your doctor."
                    }
                </Typography>
                <button
                    onClick={() => { navigate('/new-log') }}
                    style={{ background: '#f79b4f', border: 'none', padding: '10px 15px', color: "#001B58", width: '150px', borderRadius: '20px', fontWeight: '600', cursor: 'pointer' }} 
                >
                    Log Now
                </button>
            </Box>
            
            {/* ALERT BOX 2: Profile Completion/Doctor Link (Replaces Identity Verification) */}
            <Box sx={{
                width: { xs: '100%', md: '45%' },
                padding: '1.3rem 1rem',
                background: '#E6F1FF',
                borderRadius: '5px',
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
                marginTop: "1.5rem"
            }}>
                <Box sx={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <Person sx={{ width: 35, height: 35, color: '#0065D7' }} />
                    <Typography sx={{ color: '#001B58', fontSize: '18px', fontWeight: '600' }}>
                        Connect with your Doctor.
                    </Typography>
                </Box>
                <Typography sx={{ color: 'GrayText', fontSize: '13px' }}>
                    [cite_start]To enable automatic report sharing and personalized doctor insights, ensure your profile is complete and you have linked your healthcare provider (Supervisor Name [cite: 3]).
                </Typography>
                <button
                    onClick={() => { navigate('/profile') }}
                    style={{ background: '#0065D7', border: 'none', padding: '10px 15px', color: "#fff", width: '150px', borderRadius: '20px', fontWeight: '600', cursor: 'pointer' }} 
                >
                    Update Profile
                </button>
            </Box>
            
            {/* CHART: Blood Glucose Trend (Replaces Historial de Tasas) */}
            <Box sx={{
                width: { xs: '100%', md: '45%' },
                padding: '1.3rem 1rem',
                background: '#fff',
                borderRadius: '5px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                marginTop: "1.5rem",
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}>
                <Box sx={{ width: '100%' }}>
                    <Typography sx={{ fontSize: '18px', color: '#637082', fontWeight: "600" }}>7-Day Glucose Trend</Typography>
                </Box>
                <BloodGlucoseChart />
            </Box>


            {/* STATS & QUICK ACTIONS SECTION */}
            <Box sx={{
                width: { xs: '100%', md: '48.5%' }, 
                marginTop: "1.5rem", 
                display: 'flex',
                flexDirection: 'column',
                gap: '15px',
            }}>
                
                {/* STATS BLOCK: Today's Key Metrics */}
                <Box sx={{ backgroundColor: '#FFF', padding: '16px', borderRadius: '8px', display: 'flex', alignItems: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                    <Box sx={{ width: '50%' }}>
                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#001B58' }}>Avg. Glucose (Today)</Typography>
                        <Typography sx={{ color: '#0065D7', fontWeight: 'bold', }}>{todaysMetrics.avgGlucose} mg/dL</Typography>
                    </Box>
                    <Box sx={{ width: '50%', borderLeft: '1px solid gray', paddingLeft: "20px" }} >
                        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#001B58' }}>Carbs Logged (Today)</Typography>
                        <Typography sx={{ color: '#0065D7', fontWeight: 'bold' }}>{todaysMetrics.totalCarbs} grams</Typography>
                    </Box>
                </Box>

                {/* QUICK ACTION CARD: Update Profile/Settings */}
                <Box sx={{
                    backgroundColor: '#E6F1FF', padding: '16px', borderRadius: '8px', display: 'flex',
                    flexDirection: 'column', gap: '15px',
                }}>
                    <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#001B58' }}>Review Your Management Plan</Typography>
                    <Typography sx={{ color: 'GrayText', fontSize: '13px' }}>
                        Use the settings panel to verify your target ranges, update medication schedules, and set personalized health goals.
                    </Typography>
                    <button 
                        onClick={() => navigate('/settings')}
                        style={{ backgroundColor: '#0065D7', color: '#fff', padding: '12px 24px', borderRadius: '24px', border: 'none', width: '60%', cursor: 'pointer' }}
                    >
                        Go to Settings
                    </button>
                </Box>
            </Box>
        </Box>
    );
}

export default DashboardOverview;