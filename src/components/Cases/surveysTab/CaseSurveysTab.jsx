import React, { useContext, useEffect, useState } from "react";
import { Box, Button, CircularProgress, InputLabel, Table, TableContainer, TablePagination } from "@mui/material";

import { HiFilter } from "react-icons/hi";

import toast from "react-hot-toast";

import NewSurveysInteractionModal from "../../Common/NewSurveysInteractionModal";

import SurveysMailSendModal from ".././CaseModalComponets/SurveysMailSendModal";
import CaseSurveyListing from "./CaseSurveyListing";
import CaseAddSurveysModal from "../CaseAddSurveysModal";
import { BaseURL } from "../../../constants/Baseurl";
import axios from "axios";
import MiniTableHeader from "../../Common/MiniTableHeader";
import { CaseContext } from "../../../context/CaseContext";


const styles = {
    label: {
        color: "#404040",
        fontSize: "14px",
        fontWeight: 600,
    },
    buttonStyle: {
        mr: 1,
        borderRadius: "20px",
        textTransform: "capitalize",
        backgroundColor: "#9F9F9F",
        "&:hover": { backgroundColor: "#9F9F9F" },
    },
    uploadBoxStyle: {
        border: "1px dashed #E4E4E4",
        borderWidth: "2px",
        ml: 2,
        mr: 2,
        borderRadius: "20px",
        height: "300px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
    },
    uploadButtonStyle: {
        borderRadius: "20px",
        textTransform: "capitalize",
        backgroundColor: "#00A398",
        "&:hover": { backgroundColor: "#00A398" },
    },
    surveysMailModal: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 400,
        bgcolor: 'background.paper',
        border: '2px solid #000',
        boxShadow: 24,
        p: 4,
    }
};

const tableData = {
    columns: [
        "Survey ID",
        "Status",
        "Project Name",
        "Sent To",
        "Sent By",
        "Sent Date",
        "Response Date",
        // "Version",
        ""
    ],
    rows: [
        {
            id: 1,
            projectId: "",
            timesheet: "",
            month: "",
            rndHours: "",
            hourlyRate: "",
            rndExpense: "",
        },
    ],
};

const filterIcon = {
    color: "white",
    borderRadius: "50%",
    backgroundColor: "#00A398",
    fontSize: "32px",
    padding: "5px",
    marginRight: "16px",
};

const CaseSurvrysTab = ({ modifiedBy, latestUpdateTime, handleShowSurveyDetails, handleSelectedSurveyId }) => {
    const [filteredSurvey, setFilteredSurvey] = React.useState([]);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);
    const [page, setPage] = React.useState(0);
    const [open, setOpen] = React.useState(true);
    const [interactionOpen, setinteractionOpen] = React.useState(false);
    const [selectedEmail, setSelectedEmail] = React.useState("");
    const [openSurveyMailModal, setOpenSurveyMailModal] = React.useState(false);
    const [caseProjects, setCaseProjects] = useState([]);
    const { detailedCase } = useContext(CaseContext);
    const [caseSurveysList, setCaseSurveysList] = useState([]);
    const [loading, setLoading] = useState(false);

    // const [ showSurveyDetails, setShowSurveyDetails ] = useState(false);

    React.useEffect(() => {
        setFilteredSurvey(caseSurveysList.filter((_, index) => {
            return (index >= ((0) * rowsPerPage)) && (index <= (1 * rowsPerPage));
        }));
    }, [caseSurveysList])



    const handleSurveysMailClose = () => {
        setOpenSurveyMailModal(false);
    }

    const handleSurveysMailOpen = () => {
        setOpenSurveyMailModal(true);
    }

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
        setFilteredSurvey(caseSurveysList.filter((_, index) => {
            return (index >= ((newPage) * rowsPerPage)) && (index <= ((newPage + 1) * rowsPerPage));
        }));
    };


    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };
    // const handleModalClose = () => {
    //     setOpen(!open);
    // }

    const fetchAddedCaseProjects = async () => {
        // setAnchorEl(null);
        // setSelectedIndex(null);
        // setLoading(true);

        setCaseProjects([]);
        try {
            console.log(detailedCase);
            const response = await axios.get(
                `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${detailedCase?.caseId
                }/projects`
            );
            setCaseProjects(response?.data?.data);
            // setLoading(false);
        } catch (error) {
            console.error(error);
            // setLoading(false);
            setCaseProjects([]);
        }
    };

    const fetchSurveyList = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${detailedCase.caseId}/surveylist`
            );
            setCaseSurveysList(response?.data?.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
            setCaseSurveysList([]);
        }
    }

    useEffect(() => {
        fetchSurveyList();
        fetchAddedCaseProjects();
    }, [detailedCase?.caseId]);

    const handleUploadClick = (val) => {
        console.log("Opening email modal", val);
        setSelectedEmail(val);
        setinteractionOpen(true);
    };

    const handleModalClose = (value) => {
        setinteractionOpen(false);
        // handleClose();
    };

    const handleSendMail = async (recieversEmail, description, cc, selectedProjects) => {
        // console.log("reciever's email :", recieversEmail, "/n Description :", description, "/n CC :", cc);
        handleModalClose("abc");
        try {
            toast.loading("Sending an Email...");
            const res = await axios.post(`${BaseURL}/api/v1/case/${localStorage.getItem(
                "userid"
            )}/${detailedCase?.caseId}/sendsurvey`, { toMail: recieversEmail, mailBody: description, ccMails: cc, caseProjectIds: selectedProjects });
            toast.dismiss();
            console.log("mail response : ", res);
            toast.success("Email has been sent...");
        } catch (error) {
            toast.dismiss();
            toast.error(error?.message || "Failed to send Email. Server error!");
            console.error(error);
        }
    }

    const projectManagers = ["Sivarama Krishnan", "C.K.Naidu", "Mohinder Amarnath", "Kapil Dev"];
    const surveyIds = ["sv00001", "sv00002", "sv00003", "sv00004"];
    const projects = ["Irrigation Project", "Poultry website", "Restaurant chain", "Bar chains"];


    const handleOpenSurveysMailModal = () => {
        setOpenSurveyMailModal(true);
    }

    const handleCloseSurveysMailModal = () => {
        setOpenSurveyMailModal(false);
    }

    // setFilteredSurvey(data);
    return (
        <>

            <Box>
                <CaseAddSurveysModal open={open}
                    handleClose={handleModalClose}
                    data={filteredSurvey}
                />
                <Box
                    sx={{
                        borderTop: "1px solid #E4E4E4",
                        p: 1,
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <Box sx={{ px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.3rem 0.3rem" }}>
                        <InputLabel sx={styles.label}>
                            Case Surveys
                        </InputLabel>
                        <Button
                            variant="contained"
                            sx={styles.uploadButtonStyle}
                            onClick={() => handleUploadClick("")} selectedEmail={selectedEmail}
                        >
                            Send Surveys
                        </Button>
                    </Box>
                </Box>
                <Box>
                    <TableContainer sx={{ height: 300 }}>
                        <Table stickyHeader aria-label="simple table">
                            <MiniTableHeader tableData={tableData} />

                            <CaseSurveyListing
                                filledRows={filteredSurvey}
                                // showSurveyDetails={showSurveyDetails}
                                handleShowSurveyDetails={handleShowSurveyDetails}
                                handleSelectedSurveyId={handleSelectedSurveyId}
                            />
                        </Table>
                        {loading && (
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
                        {filteredSurvey?.length === 0 && (
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    marginTop: "50px",
                                    minHeight: "380px",
                                }}
                            >
                                No survey found. Please send any survey.
                            </div>
                        )}
                    </TableContainer>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25]}
                        component="div"
                        count={filteredSurvey.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                </Box>
            </Box>
            <NewSurveysInteractionModal open={interactionOpen} handleClose={handleModalClose} recieversEmail={selectedEmail} handleSendMail={handleSendMail} handleSurveysMailOpen={handleSurveysMailOpen} caseProjects={caseProjects} />
            <SurveysMailSendModal mailModalOpen={openSurveyMailModal} projectManagers={projectManagers} surveyIds={surveyIds} projects={projects} handleCaseExistModal={handleCloseSurveysMailModal} caseId={"CS0001"} client={"Techm India"} />
        </>
    );
};

export default CaseSurvrysTab;

// surveyIds, mailModalOpen, projectManagers, projects, handleCaseExistModal, caseId, client