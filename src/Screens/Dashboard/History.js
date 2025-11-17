import { Autocomplete, Box, Button, TextField, Typography } from "@mui/material";
import React, { useState, useMemo } from "react";
import { DriveFileRenameOutlineOutlined, SimCardDownloadOutlined, Bloodtype, Fastfood, NotificationAdd, FitnessCenter } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs"; 

// --- CONFIGURATION ---
const logTypes = ['All Logs', 'Blood Glucose', 'Meal Log', 'Medication', 'Activity'];

// Simulated Log Data (Mock API response)
const MOCK_LOG_DATA = [
    { id: 1, type: 'Blood Glucose', reading: 135, unit: 'mg/dL', context: 'Post-Lunch', date: '2025-11-16T14:30:00' },
    { id: 2, type: 'Meal Log', description: 'Chicken & Salad (45g Carbs)', carbs: 45, date: '2025-11-16T13:00:00' },
    { id: 3, type: 'Medication', dose: '10 units Insulin', context: 'Before Dinner', date: '2025-11-15T18:00:00' },
    { id: 4, type: 'Blood Glucose', reading: 98, unit: 'mg/dL', context: 'Fasting', date: '2025-11-15T08:00:00' },
    { id: 5, type: 'Activity', description: '30 min brisk walk', duration: 30, date: '2025-11-14T17:00:00' },
    { id: 6, type: 'Meal Log', description: 'Oatmeal & Berries (30g Carbs)', carbs: 30, date: '2025-11-14T08:30:00' },
    { id: 7, type: 'Blood Glucose', reading: 180, unit: 'mg/dL', context: 'Post-Dinner', date: '2025-11-13T20:30:00' },
];
// ----------------------

function LogHistory({ setScreen }) {
    const navigate = useNavigate();
    
    // --- STATE MANAGEMENT ---
    const [selectedType, setSelectedType] = useState('All Logs');
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [logEntries, setLogEntries] = useState(MOCK_LOG_DATA); 
    
    // --- ICON MAPPING FUNCTION ---
    const getIcon = (type) => {
        switch (type) {
            case 'Blood Glucose': return <Bloodtype sx={{ color: '#0065D7' }} />;
            case 'Meal Log': return <Fastfood sx={{ color: '#4CAF50' }} />;
            case 'Medication': return <NotificationAdd sx={{ color: '#FF9800' }} />;
            case 'Activity': return <FitnessCenter sx={{ color: '#9C27B0' }} />;
            default: return <DriveFileRenameOutlineOutlined sx={{ color: '#001B58' }} />;
        }
    };
    
    // --- DATA FILTERING LOGIC (Simulated Backend Query) ---
    const handleSearch = () => {
        let filteredData = MOCK_LOG_DATA;

        // 1. Filter by Log Type
        if (selectedType !== 'All Logs') {
            filteredData = filteredData.filter(item => item.type === selectedType);
        }

        // 2. Filter by Date Range
        if (startDate) {
            const startDay = dayjs(startDate).startOf('day');
            filteredData = filteredData.filter(item => dayjs(item.date).isAfter(startDay) || dayjs(item.date).isSame(startDay, 'day'));
        }

        if (endDate) {
            const endDay = dayjs(endDate).endOf('day');
            filteredData = filteredData.filter(item => dayjs(item.date).isBefore(endDay) || dayjs(item.date).isSame(endDay, 'day'));
        }

        setLogEntries(filteredData);
        console.log(`Search complete: Found ${filteredData.length} logs for type: ${selectedType}`);
    };

    const filteredLogEntries = useMemo(() => logEntries, [logEntries]);


    // --- NEW: VIEW DETAILS HANDLER ---
    const handleViewDetails = (logItem) => {
        // In a real application, this would open a modal or navigate to a details page.
        console.log("Viewing full details for Log ID:", logItem.id);
        alert(`Details for ${logItem.type} on ${dayjs(logItem.date).format('MM/DD/YYYY')}:\n\n${JSON.stringify(logItem, null, 2)}`);
    };

    // --- NEW: PDF REPORT DOWNLOAD HANDLER ---
    const handleDownloadReport = () => {
        // This function simulates creating and downloading a PDF.
        // You would use libraries like 'jsPDF' or 'html2canvas' here.
        const reportTitle = `DMMS_Health_Report_${dayjs().format('YYYYMMDD')}.txt`;
        const content = 
            `DMMS Health Report\n` + 
            `Generated on: ${dayjs().format('MMMM D, YYYY')}\n` +
            `Filters: Type=${selectedType}, Dates=${startDate ? dayjs(startDate).format('MM/DD') : 'All'} to ${endDate ? dayjs(endDate).format('MM/DD') : 'All'}\n\n` + 
            `--- Log Entries (${filteredLogEntries.length} Total) ---\n` +
            filteredLogEntries.map(item => 
                `[${item.type}] ${dayjs(item.date).format('HH:mm')} | Key Metric: ${item.reading || item.carbs || item.dose || item.duration}\n`
            ).join('') +
            `\n-- End of Report --`;

        // Mock download action using a Blob (works in modern browsers)
        const element = document.createElement("a");
        const file = new Blob([content], {type: 'text/plain'});
        element.href = URL.createObjectURL(file);
        element.download = reportTitle;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);

        console.log("Report download simulated.");
    };


    // --- RENDER LOG ENTRY ROW ---
    const renderLogEntry = (item) => (
        <Box key={item.id} sx={{ width: '100%', display: 'flex', alignItems: 'center', borderBottom: '1px solid #f0f0f0', padding: '10px 0' }}>
            
            {/* Column 1: Date & Type */}
            <Box sx={{ width: '30%', padding: '0rem 1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                {getIcon(item.type)}
                <Box>
                    <Typography sx={{ color: '#c0c0c0', fontSize: '12px' }}>Log Type / Date</Typography>
                    <Typography sx={{ color: '#001B58', fontWeight: 'bold', fontSize: '14px' }}>{item.type} | {dayjs(item.date).format('MMM DD, YYYY HH:mm')}</Typography>
                </Box>
            </Box>

            {/* Column 2: Key Metric (Reading or Carbs/Dose) */}
            <Box sx={{ width: '30%', borderLeft: '1px solid #e0e0e0', padding: '0rem 1rem' }}>
                <Typography sx={{ color: '#c0c0c0', fontSize: '12px' }}>Details / Context</Typography>
                
                {item.type === 'Blood Glucose' && (
                    <Box sx={{ width: '100%', display: 'flex', justifyContent: "space-between" }}>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', fontSize: '14px' }}>{item.reading} {item.unit}</Typography>
                        <Typography sx={{ color: '#0065D7', fontWeight: 'bold', fontSize: '14px' }}>{item.context}</Typography>
                    </Box>
                )}

                {item.type === 'Meal Log' && (
                    <Box sx={{ width: '100%', display: 'flex', justifyContent: "space-between" }}>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', fontSize: '14px' }}>{item.description}</Typography>
                        <Typography sx={{ color: '#0065D7', fontWeight: 'bold', fontSize: '14px' }}>{item.carbs} g Carbs</Typography>
                    </Box>
                )}
                
                {item.type === 'Medication' && (
                    <Box sx={{ width: '100%', display: 'flex', justifyContent: "space-between" }}>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', fontSize: '14px' }}>Dose: {item.dose}</Typography>
                        <Typography sx={{ color: '#0065D7', fontWeight: 'bold', fontSize: '14px' }}>{item.context}</Typography>
                    </Box>
                )}
                
                {item.type === 'Activity' && (
                    <Box sx={{ width: '100%', display: 'flex', justifyContent: "space-between" }}>
                        <Typography sx={{ color: '#001B58', fontWeight: 'bold', fontSize: '14px' }}>{item.description}</Typography>
                        <Typography sx={{ color: '#0065D7', fontWeight: 'bold', fontSize: '14px' }}>{item.duration} min</Typography>
                    </Box>
                )}
            </Box>

            {/* Column 3: Action/Details */}
            <Box sx={{ width: '30%', borderLeft: '1px solid #e0e0e0', padding: '0rem 1rem' }}>
                <Typography sx={{ color: '#c0c0c0', fontSize: '12px' }}>Actions</Typography>
                <Button 
                    size="small" 
                    startIcon={<DriveFileRenameOutlineOutlined />} 
                    onClick={() => handleViewDetails(item)} // *** ACTION HANDLER ***
                    sx={{ color: '#0065D7', textTransform: 'none' }}
                >
                    View Details
                </Button>
            </Box>
        </Box>
    );

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box sx={{
                width: '94.5%', display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: "1.5rem",
                marginBottom: "1rem", background: '#fff', borderRadius: '7px', paddingBottom: '.5rem',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}>

                <Box sx={{ width: '97%', padding: '1rem 1rem' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <Typography sx={{ color: '#001B58', fontSize: '25px', fontWeight: '600' }}>Health Log History</Typography>
                        <Typography sx={{ color: '#c0c0c0', fontSize: '15px' }}>
                            View all your recorded entries (Glucose, Meals, Medication) and download custom health reports.
                        </Typography>
                    </Box>

                    {/* --- FILTER / SEARCH BAR --- */}
                    <Box sx={{ width: '100%', display: 'flex', alignItems: 'end', gap: '1rem', marginTop: '2rem' }}>
                        
                        {/* Filter 1: Start Date */}
                        <Box sx={{ width: '25%' }}>
                            <Typography sx={{ color: '#001B58', fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>From Date</Typography>
                            <DatePicker onChange={setStartDate} value={startDate} sx={{ width: '100%' }} slotProps={{ textField: { size: 'small', fullWidth: true } }} />
                        </Box>

                        {/* Filter 2: End Date */}
                        <Box sx={{ width: '25%' }}>
                            <Typography sx={{ color: '#001B58', fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>To Date</Typography>
                            <DatePicker onChange={setEndDate} value={endDate} sx={{ width: '100%' }} slotProps={{ textField: { size: 'small', fullWidth: true } }} />
                        </Box>
                        
                        {/* Filter 3: Log Type */}
                        <Box sx={{ width: '30%' }}>
                            <Typography sx={{ color: '#001B58', fontSize: '16px', fontWeight: '600', marginBottom: '10px' }}>Log Type</Typography>
                            <Autocomplete
                                options={logTypes}
                                value={selectedType}
                                onChange={(e, newValue) => setSelectedType(newValue)}
                                renderInput={(params) => <TextField {...params} placeholder="Select Log Type" size="small" />}
                                fullWidth
                            />
                        </Box>
                        
                        {/* Action Button: Search */}
                        <Box sx={{ width: '15%' }}>
                            <button 
                                onClick={handleSearch} 
                                style={{ width: '100%', padding: '12px 0px', border: 'none', background: '#0065D7', color: '#fff', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                Search
                            </button>
                        </Box>
                    </Box>
                </Box>


                {/* --- LOG ENTRIES LIST --- */}
                <Box sx={{ width: '97%', background: '#fff', padding: '1rem 1rem' }}>
                    <Box sx={{ width: '100%', display: 'flex', alignItems: "center", justifyContent: 'space-between', borderBottom: '1.2px solid #c0c0c0', paddingBottom: '1rem' }}>
                        <Typography sx={{ color: "#001B58", fontWeight: 'bold', fontSize: '17px' }}>Health Log Entries ({filteredLogEntries.length} found)</Typography>
                        <Button 
                            onClick={handleDownloadReport} // *** ACTION HANDLER ***
                            size="small" 
                            startIcon={<SimCardDownloadOutlined />} 
                            sx={{ color: "#0065D7", textTransform: 'none' }}
                        >
                            Download Report
                        </Button>
                    </Box>

                    {filteredLogEntries.length > 0 ? (
                        filteredLogEntries.map(renderLogEntry)
                    ) : (
                        <Typography sx={{ padding: '20px', textAlign: 'center', color: 'GrayText' }}>
                            No logs found for the selected criteria. Try adjusting your dates or type filter.
                        </Typography>
                    )}
                </Box>
            </Box>
        </LocalizationProvider>
    );
}

export default LogHistory;