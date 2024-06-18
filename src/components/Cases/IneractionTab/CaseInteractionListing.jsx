import { Box, CircularProgress, InputLabel, Table, TableContainer, TablePagination } from '@mui/material'
import React, { useContext, useEffect, useState } from 'react'
import MiniTableHeader from '../../Common/MiniTableHeader';
import CaseInteractionListingData from './CaseInteractionListingData';
import { BaseURL } from '../../../constants/Baseurl';
import axios from 'axios';
import { CaseContext } from '../../../context/CaseContext';
const tableData = {
    columns: [
        "Interaction ID",
        "Project ID",
        "Project Name",
        "Status",
        "Sent Date",
        "Response Date",
        "Sent To",
        "External Link"
    ]
};
const styles = {
    inputBase: {
        borderRadius: "20px",
        height: "40px",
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
    uploadButtonStyle: {
        borderRadius: "20px",
        textTransform: "capitalize",
        backgroundColor: "#00A398",
        "&:hover": { backgroundColor: "#00A398" },
    },
}
// const interactionData = [{
//     interactionId: "IN-000001",
//     ProjectId: "000000000011258",
//     ProjectName: "Ploughing the field",
//     CreatedBy: "Manisha Verma",
//     CreatedOn: "4/2/2024 12:00:00 AM",
// },
// {
//     interactionId: "IN-000002",
//     ProjectId: "Y.IN2101358",
//     ProjectName: "Sowing the seeds",
//     CreatedBy: "Anjali Sharma",
//     CreatedOn: "5/2/2024 12:00:00 AM",
// },
// {
//     interactionId: "IN-000003",
//     ProjectId: "Y.IN2200777",
//     ProjectName: "Automation",
//     CreatedBy: "Praneeth",
//     CreatedOn: "5/2/2024 12:00:00 AM",
// },
// {
//     interactionId: "IN-000004",
//     ProjectId: "Y.IN2201303",
//     ProjectName: "Manufacture",
//     CreatedBy: "Sujit Mondal",
//     CreatedOn: "5/2/2024 12:00:00 AM",
// },];
const CaseInteractionListing = ({ handleShowInteractionListing, handleInteractionId, usedfor, caseId, projectId }) => {
    const [rowsPerPage, setRowsPerPage] = useState(5)
    const [filteredData, setFilteredData] = useState([]);
    const [currentPageNumber, setCurrentPageNumber] = useState(0);
    const [interactionData, setInteractionData] = useState([]);
    const [loader, setLoader] = useState(false);
    
    // const {detailedCase} = useContext(CaseContext);
    

    // const response = await axios.get(`${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/${projectId}/summary`);

    const getAllInteractions = async () => {
        let url_suffix;
        if (usedfor == 'case') {
            url_suffix = `caseId=${caseId}`;
        } else if (usedfor == 'project') {
            url_suffix = `projectIdentifier=${projectId}`;
        }
        try {
        const response = await axios.get(`${BaseURL}/api/v1/projects/${localStorage?.getItem("userid")}/interaction-list?${url_suffix}`);
        console.log("interaction data :", response.data.data);
        setInteractionData(response.data.data);
        } catch (error) {
            console.error("error :",error);
        }
    };
    useEffect(() => {
        getAllInteractions();
    }, [caseId, projectId]);

    useEffect(() => {
        setRowsPerPage(5);
        setCurrentPageNumber(0);
       
    }, [])
    useEffect(() => {
        const newData = interactionData?.slice(currentPageNumber * rowsPerPage, currentPageNumber * rowsPerPage + rowsPerPage);
        setFilteredData(newData);
    }, [rowsPerPage, currentPageNumber, interactionData]);

    const handlePageChange = (event, value) => {
        setCurrentPageNumber(value);
    }
    const handleRowsPerPageChange = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setCurrentPageNumber(0);
    }
    return (
        <>
            <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1, display: "flex", flexDirection: "column" }}>
                <Box sx={{ px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.5rem 0.3rem" }}>
                    <InputLabel sx={styles.label}>Case Interaction</InputLabel>
                </Box>
                <Box>
                    <TableContainer sx={{ height: 300 }}>
                        <Table stickyHeader aria-label="simple table">
                            <MiniTableHeader tableData={tableData} />
                            <CaseInteractionListingData handleShowInteractionListing={handleShowInteractionListing} handleInteractionId={handleInteractionId} rowData={filteredData} />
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
                                No Interaction found.
                            </div>
                        )}
                    </TableContainer>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25]}
                        component="div"
                        count={interactionData?.length}
                        rowsPerPage={rowsPerPage}
                        page={currentPageNumber}
                        onPageChange={handlePageChange}
                        onRowsPerPageChange={handleRowsPerPageChange}
                    />
                </Box>
            </Box>
        </>
    )
}
export default CaseInteractionListing

