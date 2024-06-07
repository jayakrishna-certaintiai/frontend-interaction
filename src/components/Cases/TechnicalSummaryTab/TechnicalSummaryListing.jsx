import { Box, Button, CircularProgress, InputAdornment, InputBase, InputLabel, Pagination, Table, TableContainer, TablePagination } from '@mui/material'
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
        // border: "1px solid #E4E4E4",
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
// const sumaryData = [{
//     TechnicalSummaryId: "TS-000001",
//     ProjectId: "PS001",
//     ProjectName: "Ploughing the field",
//     TaxConsultantName: "Raghav Deverakonda",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",

// }, {
//     TechnicalSummaryId: "TS-000002",
//     ProjectId: "Y.IN2202907",
//     ProjectName: "IAD-Airbus Americas, Inc.",
//     TaxConsultantName: "Adrian Newey",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",

// }, {
//     TechnicalSummaryId: "TS-000003",
//     ProjectId: "PS001",
//     ProjectName: "Ploughing the field",
//     TaxConsultantName: "Raghav Deverakonda",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",

// }, {
//     TechnicalSummaryId: "TS-000004",
//     ProjectId: "Y.IN2202907",
//     ProjectName: "IAD-Airbus Americas, Inc.",
//     TaxConsultantName: "Adrian Newey",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",

// }, {
//     TechnicalSummaryId: "TS-000005",
//     ProjectId: "Y.IN2202907",
//     ProjectName: "IAD-Airbus Americas, Inc.",
//     TaxConsultantName: "Adrian Newey",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",

// }, {
//     TechnicalSummaryId: "TS-000006",
//     ProjectId: "PS001",
//     ProjectName: "Ploughing the field",
//     TaxConsultantName: "Raghav Deverakonda",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",

// }, {
//     TechnicalSummaryId: "TS-000007",
//     ProjectId: "Y.IN2202907",
//     ProjectName: "IAD-Airbus Americas, Inc.",
//     TaxConsultantName: "Adrian Newey",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",

// },];


const TechnicalSummaryListing = ({ handleShowSummaryListing, getTechnicalSummaryId }) => {
    const [search, setSearch] = useState("");
    const [rowsPerPage, setRowsPerPage] = useState(5)
    const [filteredData, setFilteredData] = useState([]);
    const [currentPageNumber, setCurrentPageNumber] = useState(0);
    const { detailedCase } = useContext(CaseContext);
    const [sumaryData, setSumaryData] = useState([]);
    const [loader, setLoader] = useState(false);

    const getSummaryListing = async () => {
        setLoader(true);
        try {
            const response = await axios.get(`${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${detailedCase.caseId}/summarylist`);
            setSumaryData(response.data.data);
            setLoader(false);
        } catch (error) {
            setLoader(false);
            console.error(error);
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
        const newData = sumaryData?.slice(currentPageNumber * rowsPerPage, currentPageNumber * rowsPerPage + rowsPerPage);
        setFilteredData(newData);
    }, [rowsPerPage, currentPageNumber]);

    const handlePageChange = (event, value) => {
        setCurrentPageNumber(value);
    }

    const handleRowsPerPageChange = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setCurrentPageNumber(0);
    }

    useEffect(() => {
        if (sumaryData) {
            const trimSearch = search;
            const searchFilterData = sumaryData?.filter((data) =>
                data?.TechnicalSummaryId?.toLocaleLowerCase().includes(trimSearch?.toLocaleLowerCase()) ||
                data?.ProjectId?.toLocaleLowerCase().includes(trimSearch?.toLocaleLowerCase()) ||
                data?.ProjectName?.toLocaleLowerCase().includes(trimSearch?.toLocaleLowerCase()) ||
                data?.TaxConsultantName?.toLocaleLowerCase().includes(trimSearch?.toLocaleLowerCase()) ||
                data?.GeneratedOn?.toLocaleLowerCase().includes(trimSearch?.toLocaleLowerCase()) ||
                data?.LastEditedOn?.toLocaleLowerCase().includes(trimSearch?.toLocaleLowerCase())
            )
            setFilteredData(searchFilterData);
            setCurrentPageNumber(0);
        }
    }, [sumaryData, search])

    return (
        <>
            <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1, display: "flex", flexDirection: "column" }}>
                <Box sx={{ px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.3rem 0.3rem" }}>
                    <InputLabel sx={styles.label}>Technical Summary</InputLabel>
                    <InputBase type="text" placeholders="search..." onChange={(e) => { handleSearch(e.target.value) }} startAdornment={<InputAdornment position='start'><SearchIcon sx={styles.searchIconStyle} /> </InputAdornment>} sx={{ ...styles.inputBase, width: "40%", alignItems: "right" }} />
                </Box>
            </Box>

            <TableContainer sx={{ height: 300 }}>
                <Table stickyHeader aria-label="simple table">
                    <MiniTableHeader tableData={tableData} />
                    <CaseSummaryListing handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId} rowData={filteredData} />
                </Table>
                {loader && (
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            marginTop: "50px",
                            minHeight: "380px",
                        }}
                    >
                        <CircularProgress sx={{ color: "#00A398" }} />
                    </div>
                )}
                {filteredData.length === 0 && (
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            marginTop: "50px",
                            minHeight: "380px",
                        }}
                    >
                        No Technical Summary found.
                    </div>
                )}
            </TableContainer>

            <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={sumaryData?.length}
                rowsPerPage={rowsPerPage}
                page={currentPageNumber}
                onPageChange={handlePageChange}
                onRowsPerPageChange={handleRowsPerPageChange}
            />
        </>
    )
}

export default TechnicalSummaryListing


