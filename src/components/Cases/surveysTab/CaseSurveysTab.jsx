import React, { useContext, useEffect, useState } from "react";
import { Box, Button, CircularProgress, InputLabel, Table, TableContainer, TablePagination } from "@mui/material";
import NewSurveysInteractionModal from "../../Common/NewSurveysInteractionModal";
import CaseSurveyListing from "./CaseSurveyListing";
import CaseAddSurveysModal from "../CaseAddSurveysModal";
import { BaseURL } from "../../../constants/Baseurl";
import axios from "axios";
import MiniTableHeader from "../../Common/MiniTableHeader";
import { CaseContext } from "../../../context/CaseContext";
import toast, { Toaster } from "react-hot-toast";
import SurveyInfoboxTable from "./SurveyInfoboxTable";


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
        "Project ID",
        "Project Name",
        "Status",
        "Sent Date",
        "Response Date",
        "Age",
        "Sent By",
        "Sent To",
        "External Link",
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

const CaseSurvrysTab = ({ modifiedBy, latestUpdateTime, handleShowSurveyDetails, handleSelectedSurveyId, getReminderStatusId, company }) => {
    const [ filteredSurvey, setFilteredSurvey ] = React.useState([]);
    const [ rowsPerPage, setRowsPerPage ] = React.useState(5);
    const [ page, setPage ] = React.useState(0);
    const [ open, setOpen ] = React.useState(true);
    const [ interactionOpen, setinteractionOpen ] = React.useState(false);
    const [ selectedEmail, setSelectedEmail ] = React.useState("");
    const [ openSurveyMailModal, setOpenSurveyMailModal ] = React.useState(false);
    const [ caseProjects, setCaseProjects ] = useState([]);
    const { detailedCase } = useContext(CaseContext);
    const [ caseSurveysList, setCaseSurveysList ] = useState([]);
    const [ code, setCode ] = React.useState(null);
    const [ loading, setLoading ] = useState(false);
    const [ caseSurveyDetails, setCaseSurveyDetails ] = useState(null);
    const [ showConfirmationModal, setShowConfirmationModal ] = useState(false);

    React.useEffect(() => {
        if (Array.isArray(caseSurveysList)) {
            setFilteredSurvey(caseSurveysList?.filter((_, index) => {
                return (index >= ((0) * rowsPerPage)) && (index <= (1 * rowsPerPage));
            }));
        }

    }, [caseSurveysList?.length > 0])
    
    useEffect(() => {
        console.log("Case survey list",caseSurveysList);
    },[caseSurveysList?.length>0])

    const handleSurveysMailOpen = () => {
        setOpenSurveyMailModal(true);
    }

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
        if (Array.isArray(caseSurveysList)) {
            setFilteredSurvey(caseSurveysList?.filter((_, index) => {
                return (index >= ((newPage) * rowsPerPage)) && (index <= ((newPage + 1) * rowsPerPage));
            }));
        }
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const fetchAddedCaseProjects = async () => {
        setCaseProjects([]);
        try {
            console.log(detailedCase);
            const response = await axios.get(
                `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${detailedCase?.caseId
                }/projects`
            );
            setCaseProjects(response?.data?.data);
        } catch (error) {
            console.error(error);
            setCaseProjects([]);
        }
    };

    const fetchSurveyList = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${detailedCase.caseId}/surveylist`
            );
            console.log("survey list :",response);
            setCaseSurveysList(response?.data?.data.data);
            setCaseSurveyDetails({ totalSurveysSent: response?.data?.totalSurveysSent, totalResponsesReceived: response?.data?.totalResponsesReceived, totalRemindersSent: response?.data?.totalRemindersSent });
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
    }, [ detailedCase?.caseId ]);

    const handleUploadClick = (val) => {
        setSelectedEmail(val);
        setinteractionOpen(true);
    };

    const handleMailModalClose = (value) => {
        setinteractionOpen(false);
    };

    const handleConfirmationModalClose = () => {
        setShowConfirmationModal(false);
    }

    const handleConfirmationModalOpen = () => {
        setShowConfirmationModal(true);
    }



    const handleSendMail = async (recieversEmail, description, cc, selectedProjects) => {
        handleMailModalClose("abc");
        toast.loading("Survey sending...");
        try {
            const res = await axios.post(`${BaseURL}/api/v1/case/${localStorage.getItem(
                "userid"
            )}/${detailedCase?.caseId}/sendsurvey`, { toMail: recieversEmail, mailBody: description, ccMails: cc, caseProjectIds: selectedProjects });
            toast.dismiss();
            toast.success("Survey send successfully...");
            fetchSurveyList();
            setCode(true);
        } catch (error) {
            toast.dismiss();
            toast.error(error?.response?.data.message || "Failed to send Survey. Server error!");
            console.error(error);
            setCode(false);
        }
    }

    return (
        <>

            <Box>
                <CaseAddSurveysModal open={open}
                    handleClose={handleMailModalClose}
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
                            Case Summary
                        </InputLabel>
                        <Button
                            variant="contained"
                            sx={styles.uploadButtonStyle}
                            onClick={() => handleUploadClick("")}
                            setSelectedEmail={selectedEmail}
                        >
                            Send Surveys
                        </Button>
                    </Box>

                    <Box>
                        <SurveyInfoboxTable caseSurveyDetails={caseSurveyDetails} />
                    </Box>
                </Box>
                <Box>
                    <TableContainer sx={{ height: 300 }}>
                        <Table stickyHeader aria-label="simple table">
                            <MiniTableHeader tableData={tableData} />

                            <CaseSurveyListing
                                filledRows={filteredSurvey}
                                handleShowSurveyDetails={handleShowSurveyDetails}
                                handleSelectedSurveyId={handleSelectedSurveyId}
                                fetchSurveyList={fetchSurveyList}
                                getReminderStatusId={getReminderStatusId}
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
                        rowsPerPageOptions={[ 5, 10, 25 ]}
                        component="div"
                        count={filteredSurvey.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                </Box>
            </Box>
            <NewSurveysInteractionModal open={interactionOpen} handleClose={handleMailModalClose} recieversEmail={selectedEmail} handleSendMail={handleSendMail} handleSurveysMailOpen={handleSurveysMailOpen} caseProjects={caseProjects} company={company} handleConfirmationModalOpen={handleConfirmationModalOpen} />
            {/* <SurveysMailSendModal mailModalOpen={openSurveyMailModal}  handleCaseExistModal={handleCloseSurveysMailModal} caseId={detailedCase?.caseId} client={"Techm India"} code={code} recieversEmail={selectedEmail} fetchSurveyList={fetchSurveyList} handleConfirmationModalClose={handleConfirmationModalClose} /> */}
            <Toaster />
        </>
    );
};

export default CaseSurvrysTab;
