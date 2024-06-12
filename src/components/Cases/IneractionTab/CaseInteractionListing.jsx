import { Box, Button, CircularProgress, InputLabel, Table, TableContainer, TablePagination } from '@mui/material'
import React, { useEffect, useState } from 'react'
import MiniTableHeader from '../../Common/MiniTableHeader';
import InteractionListingData from './InteractionListingData';
import GenerateInteractionModal from './GenerateInteractionModal';
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import { BaseURL } from '../../../constants/Baseurl';
import { CaseContext } from "../../../context/CaseContext";

const tableData = {
    columns: [
        "Interaction ID",
        "Project ID",
        "Project Name",
        "Created By",
        "Created Time",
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
const interactionData = [{
    interactionId: "IN-000001",
    ProjectId: "PS001",
    ProjectName: "Ploughing the field",
    CreatedBy: "Manisha Verma",
    CreatedOn: "4/2/2024 12:00:00 AM",
},
{
    interactionId: "IN-000002",
    ProjectId: "PS002",
    ProjectName: "Sowing the seeds",
    CreatedBy: "Anjali Sharma",
    CreatedOn: "5/2/2024 12:00:00 AM",
},
{
    interactionId: "IN-000003",
    ProjectId: "PS003",
    ProjectName: "Automation",
    CreatedBy: "Praneeth",
    CreatedOn: "5/2/2024 12:00:00 AM",
},
{
    interactionId: "IN-000004",
    ProjectId: "PS004",
    ProjectName: "Manufacture",
    CreatedBy: "Sujit Mondal",
    CreatedOn: "5/2/2024 12:00:00 AM",
},];


const CaseInteractionListing = ({ handleShowInteractionListing, getInteractionId, company }) => {
    const [search, setSearch] = useState("");
    const [rowsPerPage, setRowsPerPage] = useState(5)
    const [filteredData, setFilteredData] = useState([]);
    const [currentPageNumber, setCurrentPageNumber] = useState(0);
    const [loader, setLoader] = useState(false);
    const [interactionOpen, setinteractionOpen] = React.useState(false);
    const [selectedEmail, setSelectedEmail] = React.useState("");
    const [openInteractionMailModal, setOpenInteractionMailModal] = React.useState(false);
    const [caseProjects, setCaseProjects] = useState([]);
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const { detailedCase } = React.useContext(CaseContext);
    const [code, setCode] = React.useState(null);

    useEffect(() => {
        setRowsPerPage(5);
        setCurrentPageNumber(0);
    }, [])

    useEffect(() => {
        const newData = interactionData?.slice(currentPageNumber * rowsPerPage, currentPageNumber * rowsPerPage + rowsPerPage);
        setFilteredData(newData);
    }, [rowsPerPage, currentPageNumber]);

    const handlePageChange = (event, value) => {
        setCurrentPageNumber(value);
    }

    const handleRowsPerPageChange = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setCurrentPageNumber(0);
    }
    const handleUploadClick = (val) => {
        setSelectedEmail(val);
        setinteractionOpen(true);
    };

    const handleMailModalClose = () => {
        setinteractionOpen(false);
    };

    const handleInteractionsMailOpen = () => {
        setOpenInteractionMailModal(true);
    };
    const handleConfirmationModalOpen = () => {
        setShowConfirmationModal(true);
    };

    const handleSendMail = async (recieversEmail, description, cc, selectedProjects) => {
        handleMailModalClose("abc");
        toast.loading("Interaction sending...");
        try {
            const res = await axios.post(`${BaseURL}/api/v1/case/${localStorage.getItem(
                "userid"
            )}/${detailedCase?.caseId}/sendinteraction`, { toMail: recieversEmail, mailBody: description, ccMails: cc, caseProjectIds: selectedProjects });
            toast.dismiss();
            toast.success("Interaction send successfully...");
            // fetchInteractionList();
            setCode(true);
        } catch (error) {
            toast.dismiss();
            toast.error(error?.response?.data.message || "Failed to send Interaction. Server error!");
            console.error(error);
            setCode(false);
        }
    }

    useEffect(() => {
        if (interactionData) {
            const trimSearch = search;
            const searchFilterData = interactionData?.filter((data) =>
                data?.interactionId?.toLocaleLowerCase().includes(trimSearch?.toLocaleLowerCase()) ||
                data?.ProjectId?.toLocaleLowerCase().includes(trimSearch?.toLocaleLowerCase()) ||
                data?.ProjectName?.toLocaleLowerCase().includes(trimSearch?.toLocaleLowerCase()) ||
                data?.CreatedBy?.toLocaleLowerCase().includes(trimSearch?.toLocaleLowerCase()) ||
                data?.CreatedOn?.toLocaleLowerCase().includes(trimSearch?.toLocaleLowerCase())
            )
            setFilteredData(searchFilterData);
            setCurrentPageNumber(0);
        }
    }, [interactionData, search])

    return (
        <>
            <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1, display: "flex", flexDirection: "column" }}>
                <Box sx={{ px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.5rem 0.3rem" }}>
                    <InputLabel sx={styles.label}>Case Interaction</InputLabel>
                    <Button
                        variant="contained"
                        sx={styles.uploadButtonStyle}
                        onClick={() => handleUploadClick("")}
                        setSelectedEmail={selectedEmail}
                    >
                        Generate Interaction
                    </Button>
                </Box>

                <Box>
                    <TableContainer sx={{ height: 300 }}>
                        <Table stickyHeader aria-label="simple table">
                            <MiniTableHeader tableData={tableData} />
                            <InteractionListingData handleShowInteractionListing={handleShowInteractionListing} getInteractionId={getInteractionId} rowData={filteredData} />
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
                <GenerateInteractionModal open={interactionOpen} handleClose={handleMailModalClose} recieversEmail={selectedEmail} handleSendMail={handleSendMail} handleInteractionsMailOpen={handleInteractionsMailOpen} caseProjects={caseProjects} company={company} handleConfirmationModalOpen={handleConfirmationModalOpen} />
                {/* <GenerateInteractionModal /> */}
            </Box>
        </>
    )
}

export default CaseInteractionListing


