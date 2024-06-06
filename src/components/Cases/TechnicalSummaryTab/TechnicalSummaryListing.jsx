import { Box, Button, InputAdornment, InputBase, InputLabel, Pagination, Table, TableContainer, TablePagination } from '@mui/material'
import React, { useContext, useEffect, useState } from 'react'
import SearchIcon from "@mui/icons-material/Search";
import MiniTableHeader from '../../Common/MiniTableHeader';
import CaseSummaryListing from './CaseSummaryListing';
import axios from 'axios';
import { BaseURL } from '../../../constants/Baseurl';
import { CaseContext } from '../../../context/CaseContext';
import TechnicalSummaryDetail from './TechnicalSummaryDetail';

const tableData = {
    columns: [
        "Technical Summary ID",
        "Project ID",
        "Project Name",
        "Tax Consultant",
        "Generated On",
        "Last Edited On",
    ]
};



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
    const [rowsPerPage, setRowsPerPage] = useState(5)
    const [filteredData, setFilteredData] = useState([]);
    const [currentPageNumber, setCurrentPageNumber] = useState(0);
    const { detailedCase } = useContext(CaseContext);
    const [sumaryData, setSumaryData] = useState([]);

    const getSummaryListing = async () => {
        try {
            const response = await axios.get(`${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${detailedCase.caseId}/summarylist`);
            console.log(response.data.data);
            setSumaryData(response.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getSummaryListing();
    }, [detailedCase?.caseId])

    const handleSearch = (value) => {
        setSearch(value);
    }

    useEffect(() => {
        setRowsPerPage(5);
        setCurrentPageNumber(0);
    }, [])

    useEffect(() => {
        const startIndex = currentPageNumber * rowsPerPage;
        const endIndex = startIndex + rowsPerPage;
        const newData = sumaryData.filter((data, index) => (
            index >= startIndex && index < endIndex
        ));
        setFilteredData(newData);
    }, [rowsPerPage, currentPageNumber]);

    const handlePageChange = (event, value) => {
        setCurrentPageNumber(value);
    }

    const handleRowsPerPageChange = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setCurrentPageNumber(0);
    }

    return (
        <Box>
            <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1, display: "flex", flexDirection: "column" }}>
                <Box sx={{ px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.3rem 0.3rem" }}>
                    <InputLabel sx={styles.label}>Technical Summary</InputLabel>
                    <InputBase type="text" placeholders="search..." onChange={(e) => { handleSearch(e.target.value) }} startAdornment={<InputAdornment position='start'><SearchIcon sx={styles.searchIconStyle} /> </InputAdornment>} sx={{ ...styles.inputBase, width: "40%", alignItems: "right" }} />
                </Box>
            </Box>
            <Box>
                <TableContainer sx={{ maxHeight: 300 }}>
                    <Table stickyHeader aria-label="simple table">
                        <MiniTableHeader tableData={tableData} />
                        {/* <TechnicalSummaryDetail /> */}
                        <CaseSummaryListing handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId} rowData={filteredData} />
                    </Table>
                </TableContainer>
            </Box>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25]} component="div" count={filteredData.length} rowsPerPage={rowsPerPage} page={currentPageNumber} onPageChange={handlePageChange} onRowsPerPageChange={handleRowsPerPageChange} />
        </Box>
    )
}

export default TechnicalSummaryListing


