import { Box, Button, InputAdornment, InputBase, InputLabel, Table, TableContainer } from '@mui/material'
import React, { useState } from 'react'
import SearchIcon from "@mui/icons-material/Search";
import MiniTableHeader from '../../Common/MiniTableHeader';
import CaseSummaryListing from './CaseSummaryListing';
import SummaryInfoboxTable from './SummaryInfoboxTable';

const tableData = {
    columns: [
        "Technical Summary ID",
        "Project ID",
        "Project Name",
        "Tax Consultant",
        "Generated On",
        "Last Edited On",
        // "Submitted On"
    ]
};

const sumaryData = [{
    TechnicalSummaryId: "TS-000001",
    ProjectId: "PS001",
    ProjectName: "Ploughing the field",
    TaxConsultantName: "Raghav Deverakonda",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",

}, {
    TechnicalSummaryId: "TS-000002",
    ProjectId: "Y.IN2202907",
    ProjectName: "IAD-Airbus Americas, Inc.",
    TaxConsultantName: "Adrian Newey",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",

}, {
    TechnicalSummaryId: "TS-000001",
    ProjectId: "PS001",
    ProjectName: "Ploughing the field",
    TaxConsultantName: "Raghav Deverakonda",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",

}, {
    TechnicalSummaryId: "TS-000002",
    ProjectId: "Y.IN2202907",
    ProjectName: "IAD-Airbus Americas, Inc.",
    TaxConsultantName: "Adrian Newey",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",

}, {
    TechnicalSummaryId: "TS-000002",
    ProjectId: "Y.IN2202907",
    ProjectName: "IAD-Airbus Americas, Inc.",
    TaxConsultantName: "Adrian Newey",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",

}, {
    TechnicalSummaryId: "TS-000001",
    ProjectId: "PS001",
    ProjectName: "Ploughing the field",
    TaxConsultantName: "Raghav Deverakonda",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",

}, {
    TechnicalSummaryId: "TS-000002",
    ProjectId: "Y.IN2202907",
    ProjectName: "IAD-Airbus Americas, Inc.",
    TaxConsultantName: "Adrian Newey",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",

},];

const styles = {
    inputBase: {
        borderRadius: "20px",
        height: "40px",
        border: "1px solid #E4E4E4",
        pl: 1,
        width: "200px",
    },
    label: {
        color: "#404040",
        fontSize: "14px",
        fontWeight: 600,
    },
    searchIconStyle: {
        color: "#9F9F9F",
        ml: "3px",
        mr: "-3px",
        width: "20px",
        height: "20px",
    },
}

const TechnicalSummaryListing = ({ handleShowSummaryListing, getTechnicalSummaryId }) => {
    const [search, setSearch] = useState("");
    const handleSearch = (value) => {
        setSearch(value);
    }
    // const [summaryDetails, setSummaryDetails] = useState(null);
    return (
        <Box>
            <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1, display: "flex", flexDirection: "column" }}>
                <Box sx={{ px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.3rem 0.3rem" }}>
                    <InputLabel sx={styles.label}>Technical Summary</InputLabel>
                    <InputBase type="text" placeholders="search..." onChange={(e) => { handleSearch(e.target.value) }} startAdornment={<InputAdornment position='start'><SearchIcon sx={styles.searchIconStyle} /> </InputAdornment>} sx={{ ...styles.inputBase, width: "40%", alignItems: "right" }} />
                </Box>
            </Box>
            {/* <Box>
                <SummaryInfoboxTable summaryDetails={summaryDetails} />
            </Box> */}
            <Box>
                <TableContainer sx={{ height: 300 }}>
                    <Table stickyHeader aria-label="simple table">
                        <MiniTableHeader tableData={tableData} />
                        <CaseSummaryListing handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId} rowData={sumaryData} />
                    </Table>
                </TableContainer>
            </Box>
        </Box>
    )
}

export default TechnicalSummaryListing