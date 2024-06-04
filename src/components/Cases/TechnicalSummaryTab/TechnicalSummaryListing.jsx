import { Box, Button, InputAdornment, InputBase, InputLabel, Pagination, Table, TableContainer, TablePagination } from '@mui/material'
import React, { useEffect, useState } from 'react'
import SearchIcon from "@mui/icons-material/Search";
import MiniTableHeader from '../../Common/MiniTableHeader';
import CaseSummaryListing from './CaseSummaryListing';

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

const sumaryData = [{
    TechnicalSummaryId: "TS-000001",
    ProjectId: "PS001",
    ProjectName: "Ploughing the field",
    TaxConsultantName: "Raghav Deverakonda",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",
   
},{
    TechnicalSummaryId: "TS-000002",
    ProjectId: "Y.IN2202907",
    ProjectName: "IAD-Airbus Americas, Inc.",
    TaxConsultantName: "Adrian Newey",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",
   
},{
    TechnicalSummaryId: "TS-000001",
    ProjectId: "PS001",
    ProjectName: "Ploughing the field",
    TaxConsultantName: "Raghav Deverakonda",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",
    
},{
    TechnicalSummaryId: "TS-000002",
    ProjectId: "Y.IN2202907",
    ProjectName: "IAD-Airbus Americas, Inc.",
    TaxConsultantName: "Adrian Newey",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",
    
},{
    TechnicalSummaryId: "TS-000002",
    ProjectId: "Y.IN2202907",
    ProjectName: "IAD-Airbus Americas, Inc.",
    TaxConsultantName: "Adrian Newey",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",
   
},{
    TechnicalSummaryId: "TS-000001",
    ProjectId: "PS001",
    ProjectName: "Ploughing the field",
    TaxConsultantName: "Raghav Deverakonda",
    GeneratedOn: "4/2/2024 12:00:00 AM",
    LastEditedOn: "4/2/2024 12:00:00 AM",
    
},{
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

const TechnicalSummaryListing = ({handleShowSummaryListing, getTechnicalSummaryId}) => {
    const [search, setSearch] = useState("");
    const [rowsPerPage, setRowsPerPage] = useState(5)
    const [filteredData, setFilteredData] = useState([]);
    const [currentPageNumber, setCurrentPageNumber] = useState(0);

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
            <Box sx={{borderTop: "1px solid #E4E4E4", p: 1, display: "flex", flexDirection: "column"}}>
                <Box sx={{px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.3rem 0.3rem"}}>
                    <InputLabel sx={styles.label}>Technical Summary</InputLabel>
                    <InputBase type="text" placeholders="search..." onChange={(e) => {handleSearch(e.target.value)}} startAdornment={<InputAdornment position='start'><SearchIcon sx={styles.searchIconStyle} /> </InputAdornment>} sx={{...styles.inputBase, width: "40%", alignItems: "right"}} />
                </Box>
            </Box>
            <Box>
                <TableContainer sx={{maxHeight: 300}}>
                    <Table stickyHeader aria-label="simple table">
                        <MiniTableHeader tableData={tableData}/>
                        <CaseSummaryListing handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId} rowData={filteredData} />
                    </Table>
                </TableContainer>
            </Box>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25]} component="div" count={sumaryData.length} rowsPerPage={rowsPerPage} page={currentPageNumber} onPageChange={handlePageChange} onRowsPerPageChange={handleRowsPerPageChange} />
        </Box>
    )
}

export default TechnicalSummaryListing



// import { Box, Button, InputAdornment, InputBase, InputLabel, Pagination, Table, TableContainer, TablePagination } from '@mui/material'
// import React, { useEffect, useState } from 'react'
// import SearchIcon from "@mui/icons-material/Search";
// import MiniTableHeader from '../../Common/MiniTableHeader';
// import CaseSummaryListing from './CaseSummaryListing';

// const tableData = {
//     columns: [
//         "Technical Summary ID",
//         "Project ID",
//         "Project Name",
//         "Tax Consultant",
//         "Generated On",
//         "Last Edited On",
//         // "Submitted On"
//     ]
// };

// const sumaryData = [{
//     TechnicalSummaryId: "TS-000001",
//     ProjectId: "PS001",
//     ProjectName: "Ploughing the field",
//     TaxConsultantName: "Raghav Deverakonda",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",
   
// },{
//     TechnicalSummaryId: "TS-000002",
//     ProjectId: "Y.IN2202907",
//     ProjectName: "IAD-Airbus Americas, Inc.",
//     TaxConsultantName: "Adrian Newey",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",
   
// },{
//     TechnicalSummaryId: "TS-000001",
//     ProjectId: "PS001",
//     ProjectName: "Ploughing the field",
//     TaxConsultantName: "Raghav Deverakonda",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",
    
// },{
//     TechnicalSummaryId: "TS-000002",
//     ProjectId: "Y.IN2202907",
//     ProjectName: "IAD-Airbus Americas, Inc.",
//     TaxConsultantName: "Adrian Newey",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",
    
// },{
//     TechnicalSummaryId: "TS-000002",
//     ProjectId: "Y.IN2202907",
//     ProjectName: "IAD-Airbus Americas, Inc.",
//     TaxConsultantName: "Adrian Newey",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",
   
// },{
//     TechnicalSummaryId: "TS-000001",
//     ProjectId: "PS001",
//     ProjectName: "Ploughing the field",
//     TaxConsultantName: "Raghav Deverakonda",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",
    
// },{
//     TechnicalSummaryId: "TS-000002",
//     ProjectId: "Y.IN2202907",
//     ProjectName: "IAD-Airbus Americas, Inc.",
//     TaxConsultantName: "Adrian Newey",
//     GeneratedOn: "4/2/2024 12:00:00 AM",
//     LastEditedOn: "4/2/2024 12:00:00 AM",
    
// },];

// const styles = {
//     inputBase: {
//         borderRadius: "20px",
//         height: "40px",
//         border: "1px solid #E4E4E4",
//         pl: 1,
//         width: "200px",
//     },
//     label: {
//         color: "#404040",
//         fontSize: "14px",
//         fontWeight: 600,
//     },
//     searchIconStyle: {
//         color: "#9F9F9F",
//         ml: "3px",
//         mr: "-3px",
//         width: "20px",
//         height: "20px",
//     },
// }

// const TechnicalSummaryListing = ({handleShowSummaryListing, getTechnicalSummaryId}) => {
//     const [search, setSearch] = useState("");
//     const [rowsPerPage, setRowsPerPage] = useState(5)
//     const [filteredData, setFilteredData] = useState([]);
//     const [currentPageNumber, setCurrentPageNumber] = useState(1);
//     const handleSearch = (value) => {
//         setSearch(value);
//     }

//     useEffect(() => {
//         setRowsPerPage(5);
//         setCurrentPageNumber(0);
//     }, [])

//     useEffect(() => {
//         const newData = sumaryData.filter((data, index) => {
//             if (index >= Math.max(0, (currentPageNumber) * rowsPerPage) && index < Math.min(sumaryData.length, ((currentPageNumber + 1) * rowsPerPage))) {
//                 return true;
//             }
//             // setFilteredData(newData);
//         });
//         setFilteredData(newData);
//     }, [rowsPerPage, sumaryData, currentPageNumber]);

//     const handlePageChange = (event, value) => {
//         if (value >= 0 && value <= Math.ceil(filteredData/rowsPerPage)) {
//             setCurrentPageNumber(value);
//         } else if (value < 0) {
//             setCurrentPageNumber(0);
//         } else {
//             setCurrentPageNumber(Math.ceil(filteredData/rowsPerPage));
//         }
//     }

//     const handleRowsPerPageChange = (event, value) => {
//         setRowsPerPage(parseInt(event.target.value, 10));
//         setCurrentPageNumber(0);
//     }

//   return (
//     <Box>
//         <Box sx={{borderTop: "1px solid #E4E4E4", p: 1, display: "flex", flexDirection: "column"}}>
//             <Box sx={{px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.3rem 0.3rem"}}>
//                 <InputLabel sx={styles.label}>Technical Summary</InputLabel>
//                 <InputBase type="text" placeholders="search..." onChange={(e) => {handleSearch(e.target.value)}} startAdornment={<InputAdornment position='start'><SearchIcon sx={styles.searchIconStyle} /> </InputAdornment>} sx={{...styles.inputBase, width: "40%", alignItems: "right"}} />
//             </Box>
//         </Box>
//         <Box>
//             <TableContainer sx={{height: 300}}>
//             <Table stickyHeader aria-label="simple table">
//                 <MiniTableHeader tableData={tableData}/>
//                 <CaseSummaryListing handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId} rowData={sumaryData} />
//             </Table>
//             </TableContainer>
//         </Box>
//         <TablePagination
//         rowsPerPageOptions={[5, 10, 25]} component="div" count={sumaryData.length} rowsPerPage={rowsPerPage} page={currentPageNumber} onPageChange={handlePageChange} onRowsPerPageChange={handleRowsPerPageChange} />
//     </Box>
//   )
// }

// export default TechnicalSummaryListing