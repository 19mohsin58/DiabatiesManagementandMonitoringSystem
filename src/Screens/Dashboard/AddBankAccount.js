import { Autocomplete, Box, Button, Card, CardContent, Grid, TextField, Typography } from "@mui/material";
import React, { useState, useMemo } from "react";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs"; 
import { Analytics, Download, Assessment, WarningAmber } from "@mui/icons-material";

// --- ChartJS Imports ---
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
// -----------------------

// --- CONFIGURATION ---
const REPORT_TYPES = ['Weekly Trend Summary', '30-Day Glucose Profile', 'Meal/Carb Impact Analysis', 'Medication Adherence'];
const METRICS = ['Average Glucose', 'Standard Deviation', 'Time In Range (%)', 'Total Carbs'];

// Simulated Report Data (Mock for visualization)
const MOCK_REPORT_DATA = {
    reportDetails: {
        range: dayjs().subtract(7, 'days').format('MMM D, YYYY') + ' - ' + dayjs().format('MMM D, YYYY'),
        entriesCount: 56,
    },
    keyMetrics: [
        { title: 'Avg. Glucose (7D)', value: '135 mg/dL', color: '#0065D7' },
        { title: 'Time In Range (70-180)', value: '72%', color: '#4CAF50' },
        { title: 'High Glucose Events', value: '5', color: '#FF9800' },
        { title: 'Med Adherence Rate', value: '95%', color: '#001B58' },
    ],
    // *** CHART DATA SOURCE ***
    chartData: { 
        labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'], 
        values: [150, 140, 165, 120, 130, 145, 125] 
    },
};

// --- CHART COMPONENT ---
const ReportTrendChart = ({ data, reportType }) => {
    const chartData = {
        labels: data.chartData.labels,
        datasets: [
            {
                label: reportType.includes('Glucose') ? 'Avg. Glucose (mg/dL)' : 'Trend Value',
                data: data.chartData.values,
                borderColor: '#0065D7',
                backgroundColor: 'rgba(0, 101, 215, 0.15)',
                borderWidth: 2,
                pointBackgroundColor: 'white',
                pointBorderColor: '#001B58',
                pointRadius: 6,
                pointHoverRadius: 8
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
            title: {
                display: true,
                text: `${reportType} Trend`,
            },
            tooltip: {
                callbacks: {
                    label: (context) => `Reading: ${context.raw} mg/dL`
                },
                backgroundColor: '#0065D7',
                titleColor: 'white',
                bodyColor: 'white'
            }
        },
        scales: {
            y: {
                min: 80,
                max: 200,
                title: {
                    display: true,
                    text: 'Glucose Level (mg/dL)'
                }
            }
        }
    };

    return <Line data={chartData} options={options} />;
};
// -----------------------


function HealthReports() {
    const [reportType, setReportType] = useState(REPORT_TYPES[0]);
    const [startDate, setStartDate] = useState(dayjs().subtract(7, 'days'));
    const [endDate, setEndDate] = useState(dayjs());
    const [isGenerating, setIsGenerating] = useState(false);
    const [reportData, setReportData] = useState(null);

    // --- FUNCTIONALITY: GENERATE REPORT ---
    const handleGenerateReport = () => {
        setIsGenerating(true);
        setReportData(null); 

        console.log("Generating Report...", { type: reportType, start: startDate.format('YYYY-MM-DD'), end: endDate.format('YYYY-MM-DD') });
        
        // Simulation of API delay and data fetch
        setTimeout(() => {
            setReportData(MOCK_REPORT_DATA);
            setIsGenerating(false);
            console.log("Report generated successfully.");
        }, 1500); 
    };

    // --- FUNCTIONALITY: DOWNLOAD REPORT ---
    const handleDownloadReport = () => {
        if (!reportData) return;
        
        const reportTitle = `${reportType.replace(/\s/g, '_')}_${dayjs().format('YYYYMMDD')}.txt`;
        const content = 
            `*** DMMS Health Report: ${reportType} ***\n` + 
            `\n-- Range: ${reportData.reportDetails.range}\n` + 
            `-- Total Entries Analyzed: ${reportData.reportDetails.entriesCount}\n\n` +
            `--- Key Metrics ---\n` + 
            reportData.keyMetrics.map(m => `${m.title}: ${m.value}\n`).join('') +
            `\n-- End of Report --`;

        // Mock download action using a Blob
        const element = document.createElement("a");
        const file = new Blob([content], {type: 'text/plain'});
        element.href = URL.createObjectURL(file);
        element.download = reportTitle;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);

        console.log("Report download simulated.");
    };


    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{ width: '94.5%', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: "1.5rem", marginBottom: "1rem" }}>
                
                {/* --- 1. REPORT CONTROLS --- */}
                <Card sx={{ padding: '1.5rem', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                    <Typography sx={{ color: '#001B58', fontSize: '25px', fontWeight: '600', marginBottom: '1rem' }}><Assessment sx={{ color: '#0065D7', mr: 1 }} /> Generate Health Report</Typography>
                    
                    <Grid container spacing={2} alignItems="flex-end">
                        
                        {/* Control 1: Report Type Selector */}
                        <Grid item xs={12} md={4}>
                            <Typography sx={{ color: '#001B58', fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>Report Type</Typography>
                            <Autocomplete
                                options={REPORT_TYPES}
                                value={reportType}
                                onChange={(e, newValue) => setReportType(newValue)}
                                renderInput={(params) => <TextField {...params} placeholder="Select Report Type" size="small" />}
                                fullWidth
                            />
                        </Grid>

                        {/* Control 2: Start Date */}
                        <Grid item xs={12} md={3}>
                            <Typography sx={{ color: '#001B58', fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>Start Date</Typography>
                            <DatePicker onChange={setStartDate} value={startDate} sx={{ width: '100%' }} slotProps={{ textField: { size: 'small', fullWidth: true } }} />
                        </Grid>

                        {/* Control 3: End Date */}
                        <Grid item xs={12} md={3}>
                            <Typography sx={{ color: '#001B58', fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>End Date</Typography>
                            <DatePicker onChange={setEndDate} value={endDate} sx={{ width: '100%' }} slotProps={{ textField: { size: 'small', fullWidth: true } }} />
                        </Grid>
                        
                        {/* Action Button: Generate */}
                        <Grid item xs={12} md={2}>
                            <Button
                                onClick={handleGenerateReport}
                                disabled={isGenerating}
                                variant="contained"
                                startIcon={<Analytics />}
                                sx={{ width: '100%', padding: '10px 0', fontWeight: 'bold' }}
                            >
                                {isGenerating ? 'Generating...' : 'Generate'}
                            </Button>
                        </Grid>
                    </Grid>
                </Card>

                {/* --- 2. REPORT DISPLAY AREA --- */}
                <Box sx={{ marginTop: '1rem' }}>
                    {isGenerating && (
                        <Typography sx={{ textAlign: 'center', color: '#0065D7', padding: '20px' }}>
                            Analyzing data and preparing your report...
                        </Typography>
                    )}

                    {reportData && !isGenerating && (
                        <Card sx={{ padding: '1.5rem', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0', paddingBottom: '10px' }}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#001B58' }}>{reportType} Results</Typography>
                                <Button 
                                    onClick={handleDownloadReport} 
                                    startIcon={<Download />} 
                                    variant="outlined" 
                                    sx={{ color: '#0065D7', borderColor: '#0065D7' }}
                                >
                                    Download PDF
                                </Button>
                            </Box>
                            
                            {/* Report Details & Key Metrics */}
                            <Grid container spacing={3} sx={{ marginTop: '10px' }}>
                                {reportData.keyMetrics.map((metric, index) => (
                                    <Grid item xs={6} sm={3} key={index}>
                                        <Card variant="outlined" sx={{ backgroundColor: `${metric.color}10`, borderColor: metric.color }}>
                                            <CardContent>
                                                <Typography variant="subtitle2" color="GrayText">{metric.title}</Typography>
                                                <Typography variant="h5" sx={{ fontWeight: 'bold', color: metric.color, mt: 0.5 }}>{metric.value}</Typography>
                                            </CardContent>
                                        </Card>
                                    </Grid>
                                ))}
                            </Grid>

                            {/* Chart Visualization */}
                            <Box sx={{ marginTop: '20px', padding: '20px', backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #eee' }}>
                                <ReportTrendChart data={reportData} reportType={reportType} />
                            </Box>
                            
                            {/* Doctor Feedback Section */}
                            <Box sx={{ marginTop: '20px', padding: '15px', backgroundColor: '#fffbe6', border: '1px solid #ffe0b2', borderRadius: '8px' }}>
                                <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#f79b4f', display: 'flex', alignItems: 'center' }}>
                                    <WarningAmber sx={{ mr: 1 }} /> Doctor's Summary:
                                </Typography>
                                <Typography sx={{ color: '#001B58', mt: 1 }}>
                                    Your time in range (72%) is stable. Focus on reducing the 5 high glucose events, potentially by adjusting the pre-dinner insulin dose.
                                </Typography>
                            </Box>
                        </Card>
                    )}
                </Box>
            </Box>
        </LocalizationProvider>
    );
}

export default HealthReports;