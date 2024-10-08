import React, { useContext, useEffect, useRef, useState } from "react";
import { Box, Button, CircularProgress, InputBase, InputAdornment, InputLabel, Table, TableContainer, TablePagination, Drawer, Badge } from "@mui/material";
import NewSurveysInteractionModal from "../../Common/NewSurveysInteractionModal";
import CaseSurveyListing from "./CaseSurveyListing";
import CaseAddSurveysModal from "../CaseAddSurveysModal";
import { BaseURL } from "../../../constants/Baseurl";
import axios from "axios";
import MiniTableHeader from "../../Common/MiniTableHeader";
import { CaseContext } from "../../../context/CaseContext";
import toast, { Toaster } from "react-hot-toast";
import SurveyInfoboxTable from "./SurveyInfoboxTable";
import SearchIcon from "@mui/icons-material/Search";
import { Authorization_header } from "../../../utils/helper/Constant";
import SpocIncludeProjectsModal from "../SpocIncludeProjectsModal";
import FormatDatetime, { formattedDate } from "../../../utils/helper/FormatDatetime";
import { HiFilter } from "react-icons/hi";
import { areFiltersApplied } from "../../../utils/helper/AreFiltersApplied";
import CaseProjectFilters from "../../FilterComponents/CaseProjectFilter";
import { ProjectContext } from "../../../context/ProjectContext";
import CaseSurveyFilters from "../../FilterComponents/CaseSurveyFilters";


const styles = {
    inputBase: {
        borderRadius: "20px",
        height: "40px",
        border: "1px solid #E4E4E4",
        pl: 1,
        width: "200px",
    },
    searchIconStyle: {
        color: "#9F9F9F",
        ml: "3px",
        mr: "-3px",
        width: "20px",
        height: "20px",
    },
    label: {
        color: "#404040",
        fontSize: "14px",
        fontWeight: 600,
        flexGrow: 1,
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

const styleConstants = {
    filterDownloadStyle: {
        color: "white",
        borderRadius: "50%",
        backgroundColor: "#00A398",
        fontSize: "28px",
        padding: "5px",
        marginRight: "16px",
        cursor: "pointer",
    },
    tableContainerStyle: {
        borderLeft: "1px solid #E4E4E4",
    },
    overlay: {
    },
    containerDimmed: {
    },
};

const tableData = {
    columns: [
        "Survey ID",
        "Project ID",
        "Project Name",
        "Project Code",
        "Status",
        "Sent Date",
        "Response Date",
        "Age(Days)",
        "Sent By",
        "Sent To",
        "External Link",
        "Action"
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

const CaseSurvrysTab = ({ onApplyFilters, documentType = "", handleShowSurveyDetails, handleSelectedSurveyId, getReminderStatusId, company }) => {
    const {

        caseFilterState,
        filterCaseSurveysList,
        setCurrentState,
        currentState,
        setCaseFilterState,
        triggerCaseClearFilters,
        setIsCaseFilterApplied,
    } = useContext(CaseContext);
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
    const [code, setCode] = React.useState(null);
    const [loading, setLoading] = useState(false);
    const [caseSurveyDetails, setCaseSurveyDetails] = useState(null);
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const [search, setSearch] = useState("");
    const [showUpdateSpocModal, setShowUpdateSpocModal] = useState(false);
    const [unsentSurveyList, setUnsentSurveyList] = useState([]);
    const [spocUpdateList, setSpocUpdateList] = useState([]);
    const UpdatePurposeRef = useRef();
    const [purpose, setPurpose] = useState("");
    const [selectedSurveyType, setSelectedSurveyType] = useState("");
    const [surveySortParams, setSurveySortParams] = useState({ sortField: null, sortOrder: null });

    const getSurveySortParams = ({ sortField, sortOrder }) => {
        console.log("sortParams :", sortField, ",", sortOrder)
        setSurveySortParams({ sortField: sortField, sortOrder: sortOrder });
    };
    const [filterClicked, setFilterClicked] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [filterPanelOpen, setFilterPanelOpen] = useState(false);

    const handleSelectedSurveyType = (value) => {
        setSelectedSurveyType(value);
    }

    UpdatePurposeRef.current = "Surveys"

    useEffect(() => {
        if (Array.isArray(caseSurveysList)) {

            setFilteredSurvey(caseSurveysList?.filter((_, index) => {
                return (index >= ((0) * rowsPerPage)) && (index <= (1 * (rowsPerPage - 1)));
            }));

        }
    }, [caseSurveysList, rowsPerPage])

    useEffect(() => {
        if (Array.isArray(filterCaseSurveysList)) {

            setFilteredSurvey(filterCaseSurveysList?.filter((_, index) => {
                return (index >= ((0) * rowsPerPage)) && (index <= (1 * (rowsPerPage - 1)));
            }));

        }
    }, [filterCaseSurveysList, rowsPerPage])

    const handleSurveysMailOpen = () => {
        setOpenSurveyMailModal(true);
    }



    useEffect(() => {

    }, [showUpdateSpocModal])

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
        if (Array.isArray(caseSurveysList)) {
            setFilteredSurvey(caseSurveysList?.filter((_, index) => {
                return (index >= ((newPage) * rowsPerPage)) && (index <= ((newPage + 1) * rowsPerPage));
            }));
        }
        if (Array.isArray(filterCaseSurveysList)) {
            setFilteredSurvey(filterCaseSurveysList?.filter((_, index) => {
                return (index >= ((newPage) * rowsPerPage)) && (index <= ((newPage + 1) * rowsPerPage));
            }));
        }
    };


    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleSpocShow = () => {
        setShowUpdateSpocModal(true);
    };

    const handleSpocClose = () => {
        setShowUpdateSpocModal(false);
    }

    const fetchAddedCaseProjects = async () => {
        setCaseProjects([]);
        try {
            const response = await axios.get(
                `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${detailedCase?.caseId
                }/projects`, Authorization_header()
            );
            setCaseProjects(response?.data?.data);
        } catch (error) {
            console.error(error);
            setCaseProjects([]);
        }
    };

    const fetchSurveyList = async () => {
        setLoading(true);
        const payload = { headers: Authorization_header().headers };
        if (surveySortParams && surveySortParams?.sortField && surveySortParams?.sortOrder) {
            const params = { sortField: surveySortParams?.sortField, sortOrder: surveySortParams?.sortOrder };
            payload.params = params;
        }
        try {
            const response = await axios.get(
                `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${detailedCase.caseId}/surveylist`, payload
            );
            setCaseSurveysList(response?.data?.data.data);
            setUnsentSurveyList(response?.data?.data?.unSentSurveys || []);
            const count = response?.data?.data?.counts;
            setCaseSurveyDetails({ totalSurveysSent: count?.totalSurveysSent, totalSurveysNotSent: count?.totalSurveysNotSent, totalResponsesReceived: count?.totalResponsesReceived, totalRemindersSent: count?.totalRemindersSent });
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
    }, [detailedCase?.caseId, surveySortParams]);

    useEffect(() => {
        setSpocUpdateList([...unsentSurveyList, ...caseSurveysList]);
    }, [unsentSurveyList, caseSurveysList])

    useEffect(() => {
        setSpocUpdateList([...unsentSurveyList, ...filterCaseSurveysList]);
    }, [unsentSurveyList, filterCaseSurveysList])

    useEffect(() => {
    }, [spocUpdateList])

    const handleUploadClick = (val) => {
        // setSelectedEmail(val);
        setPurpose(val)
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



    const handleSendMail = async (recieversEmail, description, cc, selectedProjects, detailedSelectedSurveyIds = []) => {
        handleMailModalClose("abc");
        toast.loading("Survey sending...");
        try {
            let res;
            if (purpose === "Survey") {
                res = await axios.post(`${BaseURL}/api/v1/case/${localStorage.getItem(
                    "userid"
                )}/${detailedCase?.caseId}/sendsurvey`, { toMail: recieversEmail, mailBody: description, ccMails: cc, caseProjectIds: selectedProjects }, Authorization_header());
            } else if (purpose === "Reminder") {
                res = await axios.post(`${BaseURL}/api/v1/case/send-reminder`, { toMail: recieversEmail, mailBody: description, ccMails: cc, surveyIds: detailedSelectedSurveyIds }, Authorization_header());
            }
            toast.dismiss();
            if (purpose === "Survey") {
                toast.success("Survey sent successfully...");
            } else {
                toast.success("Reminder sent successfully...");
            }
            fetchSurveyList();
            setCode(true);
        } catch (error) {
            toast.dismiss();
            toast.error(error?.response?.data.message || "Failed to send Survey. Server error!");
            console.error(error);
            setCode(false);
        }
    }

    useEffect(() => {
        if (caseSurveysList && search) {
            const searchText = search?.trim();
            const filteredData = caseSurveysList?.filter((task) => {

                const values = Object.values(task);
                const bools = values?.filter((value) => {
                    return ((value?.toLocaleString()?.trim()?.toLowerCase()?.toString()?.includes(searchText?.toLowerCase())) || FormatDatetime(task?.sendDate).toString().toLowerCase().trim().includes(search?.toLowerCase()));
                });
                return bools.length;
            })
            setFilteredSurvey(filteredData);
            // } else if (caseSurveysList && selectedSurveyType) {
            //     const filteredData = caseSurveysList?.filter((task) => {
            //         const values = Object.values(task);
            //         const bools = values?.filter((value) => {
            //             return (value?.toLocaleString()?.trim()?.toLowerCase()?.toString()?.includes(selectedSurveyType?.toLocaleLowerCase()));
            //         });
            //         return bools.length;
            //     })
            //     setFilteredSurvey(filteredData);
        }
    }, [search])
    useEffect(() => {
        if (filterCaseSurveysList && search) {
            const searchText = search?.trim();
            const filteredData = filterCaseSurveysList?.filter((task) => {

                const values = Object.values(task);
                const bools = values?.filter((value) => {
                    return ((value?.toLocaleString()?.trim()?.toLowerCase()?.toString()?.includes(searchText?.toLowerCase())) || FormatDatetime(task?.sendDate).toString().toLowerCase().trim().includes(search?.toLowerCase()));
                });
                return bools.length;
            })
            setFilteredSurvey(filteredData);
            // } else if (filterCaseSurveysList && selectedSurveyType) {
            //     const filteredData = filterCaseSurveysList?.filter((task) => {
            //         const values = Object.values(task);
            //         const bools = values?.filter((value) => {
            //             return (value?.toLocaleString()?.trim()?.toLowerCase()?.toString()?.includes(selectedSurveyType?.toLocaleLowerCase()));
            //         });
            //         return bools.length;
            //     })
            //     setFilteredSurvey(filteredData);
        }
    }, [search])

    useEffect(() => {
        if (caseSurveysList) {
            if (selectedSurveyType === "") {
                const filteredData = caseSurveysList?.map(task => task)
                setFilteredSurvey(filteredData);
            } else {
                const filteredData = caseSurveysList?.filter((task) => {
                    let values = [];
                    values.push(task.status);
                    const bools = values?.filter((value) => {
                        // return (value?.toLocaleString()?.trim()?.toLowerCase()?.toString()?.includes(selectedSurveyType?.toLocaleLowerCase()));
                        return (value?.toLocaleString()?.trim()?.toString()?.toLowerCase() === (selectedSurveyType?.toLocaleLowerCase()));
                    });
                    return bools.length;
                })
                setFilteredSurvey(filteredData);
            }
        }
    }, [selectedSurveyType])
    useEffect(() => {
        if (caseSurveysList) {
            if (selectedSurveyType === "") {
                const filteredData = caseSurveysList?.map(task => task)
                setFilteredSurvey(filteredData);
            } else {
                const filteredData = caseSurveysList?.filter((task) => {
                    let values = [];
                    values.push(task.status);
                    const bools = values?.filter((value) => {
                        // return (value?.toLocaleString()?.trim()?.toLowerCase()?.toString()?.includes(selectedSurveyType?.toLocaleLowerCase()));
                        return (value?.toLocaleString()?.trim()?.toString()?.toLowerCase() === (selectedSurveyType?.toLocaleLowerCase()));
                    });
                    return bools.length;
                })
                setFilteredSurvey(filteredData);
            }
        }
    }, [selectedSurveyType])

    const clearFilters = () => {
        if (page === "project") {
            setCaseFilterState({
                companyId: [],
                spocName: [],
                spockEmail: [],
                accountingYear: [],
                accYear: [],
                company: [],
                totalefforts: [0, null],
                rndExpense: [0, null],
                rndPotential: [0, null],
            });
            onApplyFilters({});
            triggerCaseClearFilters();
            setIsCaseFilterApplied(false);
        }
    };

    let projectsOptions;
    useEffect(() => {
        const shouldFetchWithFiltersProjects =
            caseFilterState.company?.length > 0 ||
            caseFilterState.spocName?.length > 0 ||
            caseFilterState.spocEmail?.length > 0 ||
            caseFilterState.accountingYear?.length > 0 ||
            caseFilterState.totalefforts?.length > 0 ||
            caseFilterState.rndExpense?.length > 0 ||
            caseFilterState.rndPotential?.length > 0;

        if (shouldFetchWithFiltersProjects) {
            projectsOptions = {
                ...(caseFilterState.companyId?.length > 0 && {
                    companyIds: caseFilterState.companyId,
                }),
                ...(caseFilterState.spocName?.length > 0 && {
                    spocName: caseFilterState.spocName,
                }),
                ...(caseFilterState.spocEmail?.length > 0 && {
                    spocEmail: caseFilterState.spocEmail,
                }),
                ...(caseFilterState.accountingYear?.length > 0 && {
                    accountingYear: caseFilterState.accountingYear,
                }),
                ...(caseFilterState.totalefforts && {
                    minTotalExpense: caseFilterState.totalefforts[0],
                }),
                ...(caseFilterState.totalefforts && {
                    maxTotalExpense: caseFilterState.totalefforts[1],
                }),
                ...(caseFilterState.rndExpense && {
                    minRnDExpense: caseFilterState.rndExpense[0],
                }),
                ...(caseFilterState.rndExpense && {
                    maxRnDExpense: caseFilterState.rndExpense[1],
                }),
                ...(caseFilterState.rndPotential && {
                    minRnDPotential: caseFilterState.rndPotential[0],
                }),
                ...(caseFilterState.rndPotential && {
                    maxRnDPotential: caseFilterState.rndPotential[1],
                }),
            };
        }
    }, [caseFilterState]);

    useEffect(() => {
        const shouldFetchWithFiltersProjects =
            caseFilterState.companyIds?.length > 0 ||
            caseFilterState.spocName?.length > 0 ||
            caseFilterState.spocEmail?.length > 0 ||
            caseFilterState.accountingYear?.length > 0 ||
            caseFilterState.totalefforts?.length > 0 ||
            caseFilterState.rndExpense?.length > 0 ||
            caseFilterState.rndPotential?.length > 0;

        if (shouldFetchWithFiltersProjects) {
            let options = {
                ...(caseFilterState.companyId?.length > 0 && {
                    client: caseFilterState.companyId,
                }),
                ...(caseFilterState.accountingYear?.length > 0 && {
                    accountingYear: caseFilterState.accountingYear,
                }),
                ...(caseFilterState.spocName?.length > 0 && {
                    spocName: caseFilterState.spocName,
                }),
                ...(caseFilterState.spocEmail?.length > 0 && {
                    spocEmail: caseFilterState.spocEmail,
                }),
                ...(caseFilterState.totalefforts && {
                    minTotalExpense: caseFilterState.totalefforts[0],
                }),
                ...(caseFilterState.totalefforts && {
                    maxTotalExpense: caseFilterState.totalefforts[1],
                }),
                ...(caseFilterState.rndExpense && {
                    minRnDExpense: caseFilterState.rndExpense[0],
                }),
                ...(caseFilterState.rndExpense && {
                    maxRnDExpense: caseFilterState.rndExpense[1],
                }),
                ...(caseFilterState.rndPotential && {
                    minRnDPotential: caseFilterState.rndPotential[0],
                }),
                ...(caseFilterState.rndPotential && {
                    maxRnDPotential: caseFilterState.rndPotential[1],
                }),
            };
            fetchAddedCaseProjects(options);
        } else {
            fetchAddedCaseProjects();
        }
    }, [currentState]);

    const applyFiltersAndFetch = (filters) => {
        if (areFiltersApplied(appliedFilters)) {
            fetchSurveyList(filters);
        } else {
            // toast.error("Please select at least one filter.");
            fetchSurveyList(filters);
        }
    };

    const appliedFilters = {
        company: caseFilterState.company,
    };


    const handleFilterClick = () => {
        setFilterClicked(!filterClicked);
        setDrawerOpen(!drawerOpen);
        setFilterPanelOpen(!filterPanelOpen);
    };

    const handleFilterPanelClose = () => {
        setFilterPanelOpen(false);
        setTimeout(() => {
            setDrawerOpen(false);
            setFilterClicked(false);  // Reset the table movement after drawer closes
        }, 0);  // Timeout to match the drawer's closing transition duration
    };

    const handleFilterClose = () => {
        setFilterPanelOpen(false);
    };

    const countActiveFilters = () => {
        let count = 0;
        if (Array.isArray(caseFilterState?.caseProjectNames)) {
            if (caseFilterState.caseProjectNames.some(caseProjectNames => caseProjectNames?.trim() !== "")) {
                count += 1;
            }
        }
        if (Array.isArray(caseFilterState?.status)) {
            if (caseFilterState.status.some(status => status?.trim() !== "")) {
                count += 1;
            }
        }
        if (Array.isArray(caseFilterState?.sentBy)) {
            if (caseFilterState.sentBy.some(sentBy => sentBy?.trim() !== "")) {
                count += 1;
            }
        }
        if (Array.isArray(caseFilterState?.sentTo)) {
            if (caseFilterState.sentTo.some(sentTo => sentTo?.trim() !== "")) {
                count += 1;
            }
        }
        if (Array.isArray(caseFilterState?.sentStartDate)) {
            if (caseFilterState.sentStartDate.some(sentStartDate => sentStartDate?.trim() !== "")) {
                count += 1;
            }
        }
        if (Array.isArray(caseFilterState?.responseReceivedStartDate)) {
            if (caseFilterState.responseReceivedStartDate.some(responseReceivedStartDate => responseReceivedStartDate?.trim() !== "")) {
                count += 1;
            }
        }
        // if (caseFilterState?.sentStartDate && caseFilterState?.sentStartDate?.trim() !== "") count += 1;
        // if (caseFilterState?.sentEndDate && caseFilterState?.sentEndDate?.trim() !== "") count += 1;
        // if (caseFilterState?.responseReceivedStartDate && caseFilterState?.responseReceivedStartDate?.trim() !== "") count += 1;
        // if (caseFilterState?.responseReceivedEndDate && caseFilterState?.responseReceivedEndDate?.trim() !== "") count += 1;
        return count;
    };

    return (
        <>

            <Box>
                <Box
                    sx={{
                        borderTop: "1px solid #E4E4E4",
                        p: 1,
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <Box sx={{ px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.3rem 0.3rem" }}>
                        <Box sx={{ display: "flex", pt: 0, pb: page === "activity" ? -1 : 0 }}>
                            <Box sx={{ marginLeft: "1px", marginTop: "-7px", display: "flex", alignItems: "center" }}>
                                {!(page === "alerts") && (
                                    <Badge
                                        badgeContent={countActiveFilters()}
                                        color="error"
                                        overlap="circular"
                                        sx={{
                                            zIndex: 2,
                                            marginRight: "0px",
                                            '& .MuiBadge-badge': {
                                                minWidth: '10px',
                                                height: '16px',
                                                fontSize: '10px',
                                                paddingLeft: '5',
                                                transform: 'translate(25%, -25%)',
                                                backgroundColor: '#FD5707',
                                            },
                                        }}
                                    >
                                        <HiFilter
                                            style={styleConstants.filterDownloadStyle}
                                            onClick={handleFilterClick}
                                        />
                                    </Badge>
                                )}
                            </Box>
                            <InputLabel sx={styles.label}>
                                Case Surveys
                            </InputLabel>
                            <Drawer
                                anchor="left"
                                open={drawerOpen}
                                onClose={handleFilterPanelClose}
                                sx={{
                                    width: '300px',
                                    flexShrink: 0,
                                }}
                                variant="persistent"
                            >
                                {filterPanelOpen && (
                                    <CaseSurveyFilters
                                        handleClose={handleFilterPanelClose}
                                        open={filterPanelOpen}
                                        page={page}
                                        documentType={documentType}
                                        onApplyFilters={applyFiltersAndFetch}
                                        style={{ position: 'absolute', left: 0 }}
                                    />
                                )}
                            </Drawer>
                        </Box>
                        <InputBase
                            type="text"
                            value={search}
                            placeholder="Search..."
                            onChange={(e) => setSearch(e.target.value)}
                            startAdornment={
                                <InputAdornment position="start">
                                    <SearchIcon sx={styles.searchIconStyle} />
                                </InputAdornment>
                            }
                            sx={{
                                ...styles.inputBase,
                                width: "25%",
                                alignItems: "right",
                                // mr: -2,
                            }}
                        />
                        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: "1rem", width: "40%" }}>
                            <Button
                                variant="contained"
                                sx={styles.uploadButtonStyle}
                                onClick={handleSpocShow}
                            // setSelectedEmail={selectedEmail}
                            >
                                Update SPOC
                            </Button>
                            <Button
                                variant="contained"
                                sx={styles.uploadButtonStyle}
                                onClick={() => handleUploadClick("Survey")}
                            // setSelectedEmail={selectedEmail}
                            >
                                Send Surveys
                            </Button>
                            <Button
                                variant="contained"
                                sx={styles.uploadButtonStyle}
                                onClick={() => handleUploadClick("Reminder")}
                            // setSelectedEmail={selectedEmail}
                            >
                                Send Reminder
                            </Button>
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            flexGrow: 1,
                            marginLeft: drawerOpen ? '300px' : '0',
                            px: 2,
                        }}
                    >
                        <SurveyInfoboxTable caseSurveyDetails={caseSurveyDetails} handleSelectedSurveyType={handleSelectedSurveyType} />
                    </Box>
                </Box>
                <Box
                    sx={{
                        flexGrow: 1,
                        marginLeft: drawerOpen ? '300px' : '0',
                        px: 2,
                    }}
                >
                    <TableContainer sx={{
                        maxHeight: "82vh",
                        overflowY: "auto",
                        borderTopLeftRadius: "20px",
                        height: 300,
                        mt: -1.5,
                        borderLeft: "1px solid #E4E4E4",
                    }}>
                        <Table stickyHeader aria-label="simple table">
                            <MiniTableHeader tableData={tableData} fetchSortParams={getSurveySortParams} />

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
                                No survey found.
                            </div>
                        )}
                    </TableContainer>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25]}
                        component="div"
                        count={caseSurveysList.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                </Box>
            </Box>
            <SpocIncludeProjectsModal open={showUpdateSpocModal} handleClose={handleSpocClose} updatePurpose={UpdatePurposeRef.current} projects={spocUpdateList} postUpdate={fetchSurveyList} />
            <NewSurveysInteractionModal open={interactionOpen} handleClose={handleMailModalClose} recieversEmail={selectedEmail} handleSendMail={handleSendMail} handleSurveysMailOpen={handleSurveysMailOpen} caseProjects={caseProjects} company={company} handleConfirmationModalOpen={handleConfirmationModalOpen} purpose={purpose} fetchSurveyList={fetchSurveyList} caseSurveysList={caseSurveysList} />
            {/* <SurveysMailSendModal mailModalOpen={openSurveyMailModal}  handleCaseExistModal={handleCloseSurveysMailModal} caseId={detailedCase?.caseId} client={"Techm India"} code={code} recieversEmail={selectedEmail} fetchSurveyList={fetchSurveyList} handleConfirmationModalClose={handleConfirmationModalClose} /> */}
            <Toaster />
        </>
    );
};

export default CaseSurvrysTab;
