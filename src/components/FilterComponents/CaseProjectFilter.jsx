import {
    Box,
    Accordion,
    AccordionDetails,
    Typography,
    Drawer,
    FormControlLabel,
    Checkbox,
    Collapse,
    TextField,
} from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { BaseURL } from "../../constants/Baseurl";
import { ProjectContext } from "../../context/ProjectContext";
import CompanySelector from "../FilterComponents/CompanySelector";
import ActionButton from "../FilterComponents/ActionButton";
import { FilterListContext } from "../../context/FiltersListContext";
import { Authorization_header } from "../../utils/helper/Constant";
import SpocNameFilters from "../FilterComponents/SpocNameFilters";
import SpocEmailFilters from "../FilterComponents/SpocEmailFilters";
import { CaseContext } from "../../context/CaseContext";
import ProjectSelector from "./ProjectSelector";
import PrimaryContactsFilter from "./PrimaryContactsFilter";

const styles = {
    drawerPaper: {
        "& .MuiDrawer-paper": {
            // borderRadius: "20px",
            height: "37%",
            display: "flex",
            flexDirection: "column",
            marginTop: "24.5rem",
            marginLeft: "20px",
            borderBottom: "1px solid #E4E4E4",
            borderTopLeftRadius: "20px",
            borderTopRightRadius: "20px",
            borderLeft: "1px solid #E4E4E4",
        },
    },
    drawerContainer: {
        display: "flex",
        flexDirection: "column",
        flex: 10,
        marginTop: "-0%",
        width: "17rem"
    },
    header: {
        display: "flex",
        alignItems: "center",
        borderBottom: "1px solid #E4E4E4",
        borderTop: "1px solid #E4E4E4",
        px: 2,
        height: "45px",
        justifyContent: "space-between",
        backgroundColor: "#ececec",
    },
    title: {
        fontWeight: "500",
        textTransform: "capitalize",
        marginRight: '-2px',
        color: 'black',
        fontSize: '16px',
        position: "sticky",
        backgroundColor: "#ececec",
    },
    closeButton: {
        color: "#9F9F9F",
        "&:hover": { color: "#FD5707" },
        marginRight: "-15px"
    },
    accordion: {
        flex: 1,
        overflow: 'auto',
        backgroundColor: 'transparent',
    },
    accordionSummary: {
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer',
        backgroundColor: 'transparent',
        '&:hover': { backgroundColor: '#03A69B1A' },
        padding: '10px',
        marginTop: "-20px"
    },
    accordionDetails: {
        overflowX: 'hidden',
    },
    footer: {
        display: "flex",
        justifyContent: "flex-end",
        padding: "16px",
        borderTop: "1px solid #E4E4E4",
        marginTop: "1px",
        gap: 1,
    },
    textField: {
        fontSize: '0.82rem',
        padding: '2px 0px',
        height: '32px',
        width: "100px",
        borderRadius: "20px",
    },
    applyButton: {
        color: "#00A398",
    },
    clearButton: {
        color: "#9F9F9F",
    },
    searchBox: {
        mt: 1,
        alignItems: "center",
        display: "flex",
        p: 1,
        pl: 2,
        width: "115%"
    },
    inputBase: {
        borderRadius: "20px",
        width: "80%",
        height: "35px",
        border: "1px solid #9F9F9F",
        mr: 2,
    },
    searchIcon: {
        color: "#9F9F9F",
        ml: "3px",
        mr: "-3px",
        width: "20px",
        height: "20px",
    },
    inputStyle: {
        borderRadius: "20px",
        width: "90%",
        height: "37px",
        border: "1px solid #9F9F9F",
        mt: 2,
        ml: 1.5,
    },
};

function CaseProjectFilters({ open, handleClose, onApplyFilters }) {
    const {
        projectFilterState,
        setProjectFilterState,
        clearProjectFilterTrigger,
        setIsProjectFilterApplied,
        triggerProjectClearFilters,
    } = useContext(ProjectContext);
    const {
        caseFilterState, detailedCase, fetchFilterProjectsList,
    } = useContext(CaseContext);
    const [filterList, setFilterList] = useState([]);
    const [company, setCompany] = useState(projectFilterState.company);
    const [caseId, setCaseId] = useState(caseFilterState.caseId);
    const [caseIdList, setCaseIdList] = useState([]);
    const [currentPageProjects, setCurrentPageProjects] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(20);
    const [filteredRows, setFilteredRows] = useState([]);
    const [showCompany, setShowCompany] = useState(false);
    const [fiscalYear, setFiscalYear] = useState([]);
    const [showFiscalYear, setShowFiscalYear] = useState(false);
    const [dataGathering, setDataGathering] = useState([]);
    const [showDataGathering, setShowDataGathering] = useState(false);
    const [projectStatus, setProjectStatus] = useState([]);
    const [showProjectStatus, setShowProjectStatus] = useState(false);
    const [surveyStatus, setSurveyStatus] = useState([]);
    const [showSurveyStatus, setShowSurveyStatus] = useState(false);
    const [interactionStatus, setInteractionStatus] = useState([]);
    const [showInteractionStatus, setShowInteractionStatus] = useState(false);
    const [timesheetStatus, setTimesheetStatus] = useState([]);
    const [showTimesheetStatus, setShowTimesheetStatus] = useState(false);
    const [FTECostStatus, setFTECostStatus] = useState([]);
    const [showFteCostStatus, setShowFteCostStatus] = useState(false);
    const [SubconCostStatus, setSubconCostStatus] = useState([]);
    const [showSubconCostStatus, setShowSubconCostStatus] = useState(false);
    const [interviewStatus, setInterviewStatus] = useState([]);
    const [showInterviewStatus, setShowInterviewStatus] = useState(false);
    const [techSummaryStatus, setTechSummaryStatus] = useState([]);
    const [showTechSummaryStatus, setShowTechSummaryStatus] = useState(false);
    const [finSummaryStatus, setFinSummaryStatus] = useState([]);
    const [showFinSummaryStatus, setShowFinSummaryStatus] = useState(false);
    const [cFormStatus, setCFormStatus] = useState([]);
    const [showCFormStatus, setShowCFormStatus] = useState(false);
    const [reviewStatus, setReviewStatus] = useState([]);
    const [showReviewStatus, setShowReviewStatus] = useState(false);
    const [projectNames, setProjectNames] = useState(projectFilterState.projectNames);
    const [projectNamesList, setProjectNamesList] = useState([]);
    const [showCaseProjectName, setShowCaseProjectName] = useState(false);
    const [spocName, setSpocName] = useState(projectFilterState.spocName);
    const [spocNameList, setSpocNameList] = useState([]);
    const [showSpocName, setShowSpocName] = useState(false);
    const [spocEmail, setSpocEmail] = useState(projectFilterState.spocEmail);
    const [spocEmailList, setSpocEmailList] = useState([]);
    const [showSpocEmail, setShowSpocEmail] = useState(false);
    const [lastUpdateBy, setLastUpdateBy] = useState([]);
    const [showLastUpdateBy, setShowLastUpdateBy] = useState(false);
    const [fteCost, setfteCost] = useState({ min: null, max: null });
    const [showFteCost, setShowFteCost] = useState(false);
    const [subCost, setSubCost] = useState({ min: null, max: null });
    const [showSubCost, setShowSubCost] = useState(false);
    const [totalCost, setTotalCost] = useState({ min: null, max: null });
    const [showTotalCost, setShowTotalCost] = useState(false);
    const [isAccordionOpen, setIsAccordionOpen] = useState(false);
    const [projectsCountError, setProjectsCountError] = useState('');
    const [projectsCountError2, setProjectsCountError2] = useState('');
    const [projectsCountError3, setProjectsCountError3] = useState('');
    const [positiveNumberError, setPositiveNumberError] = useState('');
    const [positiveNumberError2, setPositiveNumberError2] = useState('');
    const [positiveNumberError3, setPositiveNumberError3] = useState('');
    const { clientList } = useContext(FilterListContext);
    const [showTotalExpense, setShowTotalExpense] = useState(false);
    const [showRnDExpense, setShowRnDExpense] = useState(false);
    const [showRnDPotential, setShowRnDPotential] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const filterFields = [
        { label: 'Account' },
        { label: 'Fiscal year' },
        { label: 'SPOC Name' },
        { label: 'SPOC Email' },
        { label: 'Data Gathering' },
        { label: 'Project Status' },
        { label: 'Survey Status' },
        { label: 'Interaction Status' },
        { label: 'Timesheet Status' },
        { label: 'Cost Status - Employee' },
        { label: 'Cost Status - Sub-Con' },
        { label: 'Technical Interview Status' },
        { label: 'Technical Summary Status' },
        { label: 'Financial Summary Status' },
        { label: 'Claims Form Status' },
        { label: 'Final Review Status' },
        { label: 'Last Updated By' },
        { label: 'FTE Cost' },
        { label: 'Subcon Cost' },
        { label: 'Total Project Cost' },
        { label: 'QRE FTE' },
        { label: 'QRE Subcon' },
        { label: 'Total QRE' },
        { label: 'Project Hours - FTE' },
        { label: 'Project Hours - Sub-Con' },
        { label: 'Project Hours - Total' },
        { label: 'QRE (%) - Potential' },
        { label: 'QRE (%) - Adjustment' },
        { label: 'QRE (%) - Final' },
        { label: 'QRE Credits' },
        { label: "Survey-Sent Date" },
        { label: "Survey-Reminder Sent Date" },
        { label: "Survey-Response Date" },
        { label: "Last Updated Date" },
    ];

    const handleSearchInputChange = (event) => {
        const value = event.target.value.toLowerCase();
        setSearchTerm(value);
    };

    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [open]);
    const handleFilterChange = ({ field, scale }) => (event, newValue) => {
        const value = newValue ?? event.target.value;

        setProjectFilterState((prev) => {
            if (scale === "min" || scale === "max") {
                const updatedField = Array.isArray(prev[field]) ? [...prev[field]] : [];
                updatedField[scale === "min" ? 0 : 1] = value;

                const minValue = parseFloat(updatedField[0]);
                const maxValue = parseFloat(updatedField[1]);

                if (field === "totalefforts") {
                    setProjectsCountError('');
                    setPositiveNumberError('');
                }
                if (field === "rndExpense") {
                    setProjectsCountError2('');
                    setPositiveNumberError2('');
                }
                if (field === "rndPotential") {
                    setProjectsCountError3('');
                    setPositiveNumberError3('');
                }

                if (value < 0) {
                    if (field === "totalefforts") {
                        setPositiveNumberError("Only positive num");
                    }
                    if (field === "rndExpense") {
                        setPositiveNumberError2("Only positive num");
                    }
                    if (field === "rndPotential") {
                        setPositiveNumberError3("Only positive num");
                    }
                } else {
                    if (minValue && maxValue && minValue > maxValue) {
                        if (field === "totalefforts") {
                            setProjectsCountError("Max should be greater than Min");
                        }
                        if (field === "rndExpense") {
                            setProjectsCountError2("Max should be greater than Min");
                        }
                        if (field === "rndPotential") {
                            setProjectsCountError3("Max should be greater than Min");
                        }
                    }
                }

                return {
                    ...prev,
                    [field]: updatedField
                };
            } else {
                return {
                    ...prev,
                    [field]: value
                };
            }
        });
    };
    const currentData = filteredRows?.slice(
        (currentPageProjects - 1) * itemsPerPage,
        currentPageProjects * itemsPerPage
    );

    while (currentData?.length < itemsPerPage) {
        currentData?.push({});
    }

    useEffect(() => {
        const updatedCompanyId = Array.isArray(company) ? company.map(c => c.companyId) : undefined;
        const updateCaseId = caseIdList?.find((c) => c?.name === caseId)?.caseIds;
        const updatedProjectNamesId = projectNamesList?.find((proj) => proj?.caseprojectName === projectNames)?.projectNamesId;
        const updatedSpocNameId = spocNameList?.find((proj) => proj?.name === spocName)?.spocNameId;
        const updatedSpocEmailId = spocEmailList?.find((proj) => proj?.name === spocEmail)?.spocEmailId;

        setProjectFilterState(prev => ({
            ...prev,
            companyId: updatedCompanyId,
            company,
            projectNamesId: [updatedProjectNamesId],
            projectNames,
            spocNameId: [updatedSpocNameId],
            spocName,
            spocEmailId: [updatedSpocEmailId],
            spocEmail,
            caseIds: [updateCaseId],
            caseId,
        }));
    }, [company, caseId, clientList, projectNames, projectNamesList, spocName, spocEmail, spocNameList, spocEmailList]);


    const fetchProjectsList = async () => {
        try {
            const queryParams = new URLSearchParams();
            if (detailedCase?.caseId) queryParams.append("caseId", detailedCase.caseId);
            const queryString = queryParams.toString();
            const url = `${BaseURL}/api/v1/projects/project-filter-values${queryString ? `?${queryString}` : ""}`;
            const response = await axios.get(url, Authorization_header());
            const data = response?.data?.data || {};

            setFilterList(data);
            setProjectNamesList(data?.projectNames || []);
            setSpocNameList(data?.spocNames || []);
            setSpocEmailList(data?.spocEmails || []);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchProjectsList();
    }, [projectFilterState.companyIds]);

    useEffect(() => {
        if (clearProjectFilterTrigger) {
            setCompany([]);
            setProjectNames([]);
            setSpocName([]);
            setSpocEmail([]);
            setFiscalYear([]);
            setProjectFilterState({
                companyId: [],
                caseId: [],
                company: [],
                projectNames: [],
                spocName: [],
                spocEmail: [],
                dataGathering: [],
                fiscalYear: [],
                totalefforts: [0, null],
                rndExpense: [0, null],
                rndPotential: [0, null],
            });
            setShowCompany(false);
            setShowFiscalYear(false);
            setShowSpocName(false);
            setShowSpocEmail(false);
            setShowTotalExpense(false);
            setShowRnDExpense(false);
            setShowRnDPotential(false)
            setShowCaseProjectName(false);
        }
    }, [clearProjectFilterTrigger]);

    useEffect(() => {
        const shouldFetchWithFiltersProjects =
            projectFilterState.caseId?.length > 0 ||
            projectFilterState.spocName?.length > 0 ||
            projectFilterState.spocEmail?.length > 0 ||
            projectFilterState.projectNames?.length > 0 ||
            projectFilterState.totalefforts?.length > 0 ||
            projectFilterState.rndExpense?.length > 0 ||
            projectFilterState.rndPotential?.length > 0;
        if (shouldFetchWithFiltersProjects) {
            let projectsOptions = {
                ...(projectFilterState.caseId?.length > 0 && {
                    caseId: projectFilterState.caseId,
                }),
                ...(projectFilterState.spocName?.length > 0 && {
                    spocName: projectFilterState.spocName,
                }),
                ...(projectFilterState.spocEmail?.length > 0 && {
                    spocEmail: projectFilterState.spocEmail,
                }),
                ...(projectFilterState.projectNames?.length > 0 && {
                    projectNames: projectFilterState.projectNames,
                }),
                ...(projectFilterState.totalefforts && {
                    minTotalExpense: projectFilterState.totalefforts[0],
                }),
                ...(projectFilterState.totalefforts && {
                    maxTotalExpense: projectFilterState.totalefforts[1],
                }),
                ...(projectFilterState.rndExpense && {
                    minRnDExpense: projectFilterState.rndExpense[0],
                }),
                ...(projectFilterState.rndExpense && {
                    maxRnDExpense: projectFilterState.rndExpense[1],
                }),
                ...(projectFilterState.rndPotential && {
                    minRnDPotential: projectFilterState.rndPotential[0],
                }),
                ...(projectFilterState.rndPotential && {
                    maxRnDPotential: projectFilterState.rndPotential[1],
                }),
            };
        }
    }, [projectFilterState]);

    const clearFilters = () => {
        setCompany([]);
        setSpocName([]);
        setSpocEmail([]);
        setSearchTerm('');
        setProjectNames([]);
        setProjectFilterState({
            companyId: [],
            portfolioId: [],
            accountingYear: [],
            accYear: [],
            company: [],
            projectNames: [],
            spocName: [],
            spocEmail: [],
            dataGathering: [],
            totalefforts: [0, null],
            rndExpense: [0, null],
            rndPotential: [0, null],
        });
        setPositiveNumberError('');
        setPositiveNumberError2('');
        setPositiveNumberError3('');
        setProjectsCountError('');
        setProjectsCountError2('');
        setProjectsCountError3('');
        onApplyFilters({});
        triggerProjectClearFilters();
        setIsProjectFilterApplied(false);
    };

    const applyFilters = () => {
        const filters = {
            ...(detailedCase?.caseId && { caseId: detailedCase?.caseId }),
            ...(projectNames?.length > 0 && { projectNames }),
            ...(spocName?.length > 0 && { spocName }),
            ...(spocEmail?.length > 0 && { spocEmail }),
            ...(projectFilterState.totalefforts && {
                minTotalExpense: projectFilterState.totalefforts[0],
                maxTotalExpense: projectFilterState.totalefforts[1],
            }),
            ...(projectFilterState.rndExpense && {
                minRnDExpense: projectFilterState.rndExpense[0],
                maxRnDExpense: projectFilterState.rndExpense[1],
            }),
            ...(projectFilterState.rndPotential && {
                minRnDPotential: projectFilterState.rndPotential[0],
                maxRnDPotential: projectFilterState.rndPotential[1],
            }),
        };
        fetchFilterProjectsList(filters);
    };

    return (
        <Drawer
            anchor="left"
            open={open}
            onClose={handleClose}
            variant="persistent"
            sx={styles.drawerPaper}
        >
            <Box sx={styles.drawerContainer}>
                <Box sx={styles.header}>
                    <Typography sx={styles.title}>
                        Project Filter
                    </Typography>
                </Box>
                <Box sx={styles.accordion}>
                    <Accordion
                        sx={{
                            height: "100%",
                            overflow: 'auto',
                            backgroundColor: isAccordionOpen ? '#FFFFFF' : 'transparent',
                            '&:hover': { backgroundColor: '#FFFFFF' },
                            boxShadow: 'none',
                            borderRadius: "20px",
                        }}
                        expanded={isAccordionOpen}
                    >
                        <AccordionDetails sx={styles.accordionDetails}>
                            <Box>
                                {filterFields
                                    .filter(field => field.label.toLowerCase().includes(searchTerm))
                                    .map((field, index) => (
                                        <Box key={index}>
                                            <FormControlLabel
                                                control={
                                                    <>
                                                        <Checkbox
                                                            checked={
                                                                field.label === "Account"
                                                                    ? showCompany
                                                                    : field.label === 'Fiscal year'
                                                                        ? showFiscalYear
                                                                        : field.label === "SPOC Name"
                                                                            ? showSpocName
                                                                            : field.label === "SPOC Email"
                                                                                ? showSpocEmail
                                                                                : field.label === 'Data Gathering'
                                                                                    ? showDataGathering
                                                                                    : field.label === 'Project Status'
                                                                                        ? showProjectStatus
                                                                                        : field.label === 'Survey Status'
                                                                                            ? showSurveyStatus
                                                                                            : field.label === 'Interaction Status'
                                                                                                ? showInteractionStatus
                                                                                                : field.label === 'Timesheet Status'
                                                                                                    ? showTimesheetStatus
                                                                                                    : field.label === "Cost Status - Employee"
                                                                                                        ? showFteCostStatus
                                                                                                        : field.label === "Cost Status - Sub-Con"
                                                                                                            ? showSubconCostStatus
                                                                                                            : field.label === "Technical Interview Status"
                                                                                                                ? showInterviewStatus
                                                                                                                : field.label === "Technical Summary Status"
                                                                                                                    ? showTechSummaryStatus
                                                                                                                    : field.label === "Financial Summary Status"
                                                                                                                        ? showFinSummaryStatus
                                                                                                                        : field.label === "Claims Form Status"
                                                                                                                            ? showCFormStatus
                                                                                                                            : field.label === "Final Review Status"
                                                                                                                                ? showReviewStatus
                                                                                                                                : field.label === "Last Updated By"
                                                                                                                                    ? showLastUpdateBy
                                                                                                                                    : field.label === "FTE Cost"
                                                                                                                                        ? showFteCost
                                                                                                                                        : field.label === "Total Expense"
                                                                                                                                            ? showTotalExpense
                                                                                                                                            : field.label === "R&D Expense"
                                                                                                                                                ? showRnDExpense
                                                                                                                                                : field.label === "R&D Potential"
                                                                                                                                                    ? showRnDPotential
                                                                                                                                                    : false
                                                            }
                                                            onChange={(e) => {

                                                                if (field.label === "Account") {
                                                                    if (e.target.checked) {
                                                                        setShowCompany(true);
                                                                    } else {
                                                                        setShowCompany(false);
                                                                        setCompany([]);
                                                                    }
                                                                } else if (field.label === 'Fiscal year') {

                                                                    if (e.target.checked) {
                                                                        setShowFiscalYear(true);
                                                                    } else {
                                                                        setShowFiscalYear(false);
                                                                        setFiscalYear([]);
                                                                    }
                                                                } else if (field.label === "Project Name") {
                                                                    if (e.target.checked) {
                                                                        setShowCaseProjectName(true);
                                                                    } else {
                                                                        setShowCaseProjectName(false);
                                                                        setProjectNames([]);
                                                                    }
                                                                } else if (field.label === "SPOC Name") {
                                                                    if (e.target.checked) {
                                                                        setShowSpocName(true);
                                                                    } else {
                                                                        setShowSpocName(false);
                                                                        setSpocName([]);
                                                                    }
                                                                } else if (field.label === "SPOC Email") {
                                                                    if (e.target.checked) {
                                                                        setShowSpocEmail(true);
                                                                    } else {
                                                                        setShowSpocEmail(false);
                                                                        setSpocEmail([]);
                                                                    }
                                                                } else if (field.label === 'Data Gathering') {
                                                                    if (e.target.checked) {
                                                                        setShowDataGathering(true);
                                                                    } else {
                                                                        setShowDataGathering(false);
                                                                        setDataGathering([]);
                                                                    }
                                                                } else if (field.label === 'Project Status') {
                                                                    if (e.target.checked) {
                                                                        setShowProjectStatus(true);
                                                                    } else {
                                                                        setShowProjectStatus(false);
                                                                        setProjectStatus([]);
                                                                    }
                                                                } else if (field.label === "Survey Status") {
                                                                    if (e.target.checked) {
                                                                        setShowSurveyStatus(true);
                                                                    } else {
                                                                        setShowSurveyStatus(false);
                                                                        setSurveyStatus([]);
                                                                    }
                                                                } else if (field.label === "Interaction Status") {
                                                                    if (e.target.checked) {
                                                                        setShowInteractionStatus(true);
                                                                    } else {
                                                                        setShowInteractionStatus(false);
                                                                        setInteractionStatus([]);
                                                                    }
                                                                } else if (field.label === "Timesheet Status") {
                                                                    if (e.target.checked) {
                                                                        setShowTimesheetStatus(true);
                                                                    } else {
                                                                        setShowTimesheetStatus(false);
                                                                        setTimesheetStatus([]);
                                                                    }
                                                                } else if (field.label === "Cost Status - Employee") {
                                                                    if (e.target.checked) {
                                                                        setShowFteCostStatus(true);
                                                                    } else {
                                                                        setShowFteCostStatus(false);
                                                                        setFTECostStatus([]);
                                                                    }
                                                                } else if (field.label === "Cost Status - Sub-Con") {
                                                                    if (e.target.checked) {
                                                                        setShowSubconCostStatus(true);
                                                                    } else {
                                                                        setShowSubconCostStatus(false);
                                                                        setSubconCostStatus([]);
                                                                    }
                                                                } else if (field.label === "Technical Interview Status") {
                                                                    if (e.target.checked) {
                                                                        setShowInterviewStatus(true);
                                                                    } else {
                                                                        setShowInterviewStatus(false);
                                                                        setInterviewStatus([]);
                                                                    }
                                                                } else if (field.label === "Technical Summary Status") {
                                                                    if (e.target.checked) {
                                                                        setShowTechSummaryStatus(true);
                                                                    } else {
                                                                        setShowTechSummaryStatus(false);
                                                                        setTechSummaryStatus([]);
                                                                    }
                                                                } else if (field.label === "Financial Summary Status") {
                                                                    if (e.target.checked) {
                                                                        setShowFinSummaryStatus(true);
                                                                    } else {
                                                                        setShowFinSummaryStatus(false);
                                                                        setFinSummaryStatus([]);
                                                                    }
                                                                } else if (field.label === "Claims Form Status") {
                                                                    if (e.target.checked) {
                                                                        setShowCFormStatus(true);
                                                                    } else {
                                                                        setShowCFormStatus(false);
                                                                        setCFormStatus([]);
                                                                    }
                                                                } else if (field.label === "Final Review Status") {
                                                                    if (e.target.checked) {
                                                                        setShowReviewStatus(true);
                                                                    } else {
                                                                        setShowReviewStatus(false);
                                                                        setReviewStatus([]);
                                                                    }
                                                                } else if (field.label === "Last Updated By") {
                                                                    if (e.target.checked) {
                                                                        setShowLastUpdateBy(true);
                                                                    } else {
                                                                        setShowLastUpdateBy(false);
                                                                        setLastUpdateBy([]);
                                                                    }
                                                                } else if (field.label === "FTE Cost") {
                                                                    if (e.target.checked) {
                                                                        setShowFteCost(true);
                                                                    } else {
                                                                        setShowFteCost(false);
                                                                        setfteCost([]);
                                                                    }
                                                                } else if (field.label === "Total Expense") {
                                                                    if (e.target.checked) {
                                                                        setShowTotalExpense(true);
                                                                    } else {
                                                                        setShowTotalExpense(false);
                                                                        setProjectFilterState(prev => ({
                                                                            ...prev,
                                                                            totalefforts: [0, null],
                                                                        }));
                                                                    }
                                                                } else if (field.label === "R&D Expense") {
                                                                    if (e.target.checked) {
                                                                        setShowRnDExpense(true);
                                                                    } else {
                                                                        setShowRnDExpense(false);
                                                                        setProjectFilterState(prev => ({
                                                                            ...prev,
                                                                            rndExpense: [0, null],
                                                                        }));
                                                                    }
                                                                } else if (field.label === "R&D Potential") {
                                                                    if (e.target.checked) {
                                                                        setShowRnDPotential(true);
                                                                    } else {
                                                                        setShowRnDPotential(false);
                                                                        setProjectFilterState(prev => ({
                                                                            ...prev,
                                                                            rndPotential: [0, null],
                                                                        }));
                                                                    }
                                                                }
                                                            }}
                                                            sx={{
                                                                "&.Mui-checked": {
                                                                    color: "#00A398",
                                                                },
                                                                "& .MuiSvgIcon-root": {
                                                                    fontSize: 20,
                                                                },
                                                            }}
                                                        />
                                                    </>
                                                }
                                                label={field.label}
                                            />
                                            {field.label === 'Account' && (
                                                <Collapse in={showCompany}>
                                                    <CompanySelector company={company} clientList={clientList} setCompany={setCompany} />
                                                </Collapse>
                                            )}
                                            {field.label === 'Project Name' && (
                                                <Collapse in={showCaseProjectName}>
                                                    <ProjectSelector
                                                        projectNames={projectNames}
                                                        projectNamesList={projectNamesList}
                                                        setProjectNames={setProjectNames} />
                                                </Collapse>
                                            )}
                                            {field.label === 'Fiscal year' && (
                                                <>
                                                    <Collapse in={showFiscalYear}>
                                                        <PrimaryContactsFilter primaryContactsList={filterList?.fiscalYears} primaryContacts={fiscalYear} setPrimaryContacts={setFiscalYear} />
                                                    </Collapse>
                                                </>
                                            )}
                                            {field.label === 'SPOC Name' && (
                                                <Collapse in={showSpocName}>
                                                    <SpocNameFilters
                                                        spocName={spocName}
                                                        spocNameList={spocNameList}
                                                        setSpocName={setSpocName}
                                                    />
                                                </Collapse>
                                            )}
                                            {field.label === 'SPOC Email' && (
                                                <Collapse in={showSpocEmail}>
                                                    <SpocEmailFilters
                                                        spocEmail={spocEmail}
                                                        spocEmailList={spocEmailList}
                                                        setSpocEmail={setSpocEmail}
                                                    />
                                                </Collapse>
                                            )}
                                            {field.label === 'Data Gathering' && (
                                                <Collapse in={showDataGathering}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.s_data_gathering} primaryContacts={dataGathering} setPrimaryContacts={setDataGathering} />
                                                </Collapse>
                                            )}
                                            {field.label === 'Project Status' && (
                                                <Collapse in={showProjectStatus}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.s_project_status} primaryContacts={projectStatus} setPrimaryContacts={setProjectStatus} />
                                                </Collapse>
                                            )}
                                            {field.label === "Survey Status" && (
                                                <Collapse in={showSurveyStatus}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.surveyStatuses} primaryContacts={surveyStatus} setPrimaryContacts={setSurveyStatus} />
                                                </Collapse>
                                            )}
                                            {field.label === "Interaction Status" && (
                                                <Collapse in={showInteractionStatus}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.s_interaction_status} primaryContacts={interactionStatus} setPrimaryContacts={setInteractionStatus} />
                                                </Collapse>
                                            )}
                                            {field.label === "Timesheet Status" && (
                                                <Collapse in={showTimesheetStatus}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.s_timesheet_status} primaryContacts={timesheetStatus} setPrimaryContacts={setTimesheetStatus} />
                                                </Collapse>
                                            )}
                                            {field.label === "Cost Status - Employee" && (
                                                <Collapse in={showFteCostStatus}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.s_fte_cost_status} primaryContacts={FTECostStatus} setPrimaryContacts={setFTECostStatus} />
                                                </Collapse>
                                            )}
                                            {field.label === "Cost Status - Sub-Con" && (
                                                <Collapse in={showSubconCostStatus}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.s_subcon_cost_status} primaryContacts={SubconCostStatus} setPrimaryContacts={setSubconCostStatus} />
                                                </Collapse>
                                            )}
                                            {field.label === "Technical Interview Status" && (
                                                <Collapse in={showInterviewStatus}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.s_technical_interview_status} primaryContacts={interviewStatus} setPrimaryContacts={setInterviewStatus} />
                                                </Collapse>
                                            )}
                                            {field.label === "Technical Summary Status" && (
                                                <Collapse in={showTechSummaryStatus}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.s_technical_summary_status} primaryContacts={techSummaryStatus} setPrimaryContacts={setTechSummaryStatus} />
                                                </Collapse>
                                            )}
                                            {field.label === "Financial Summary Status" && (
                                                <Collapse in={showFinSummaryStatus}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.s_financial_summary_status} primaryContacts={finSummaryStatus} setPrimaryContacts={setFinSummaryStatus} />
                                                </Collapse>
                                            )}
                                            {field.label === "Claims Form Status" && (
                                                <Collapse in={showCFormStatus}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.s_claims_form_status} primaryContacts={cFormStatus} setPrimaryContacts={setCFormStatus} />
                                                </Collapse>
                                            )}
                                            {field.label === "Final Review Status" && (
                                                <Collapse in={showReviewStatus}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.s_final_review_status} primaryContacts={reviewStatus} setPrimaryContacts={setReviewStatus} />
                                                </Collapse>
                                            )}
                                            {field.label === "Last Updated By" && (
                                                <Collapse in={showLastUpdateBy}>
                                                    <PrimaryContactsFilter primaryContactsList={filterList?.lastUpdatedBys} primaryContacts={lastUpdateBy} setPrimaryContacts={setLastUpdateBy} />
                                                </Collapse>
                                            )}
                                            {field.label === "FTE Cost" && (
                                                <Collapse in={showFteCostStatus}>

                                                </Collapse>
                                            )}
                                            {field.label === 'Total Expense' && (
                                                <Collapse in={showTotalExpense}>
                                                    <Box display="flex" gap={3}>
                                                        <TextField
                                                            name="min"
                                                            type="number"
                                                            value={Array.isArray(projectFilterState?.totalefforts) ? projectFilterState.totalefforts[0] : ''}
                                                            onChange={handleFilterChange({ field: "totalefforts", scale: "min" })}
                                                            placeholder="Min Value"
                                                            fullWidth
                                                            InputProps={{
                                                                sx: styles.textField,
                                                            }}
                                                            InputLabelProps={{
                                                                style: { width: '100%', marginTop: "-10px" },
                                                            }}
                                                            error={!!positiveNumberError}
                                                            helperText={positiveNumberError || ""}
                                                            FormHelperTextProps={{
                                                                sx: { textAlign: 'left', padding: 0, margin: 0, fontSize: '0.8rem', color: 'red' },
                                                            }}
                                                            sx={{ padding: '0px' }}
                                                        />
                                                        <TextField
                                                            name="max"
                                                            type="number"
                                                            value={Array.isArray(projectFilterState?.totalefforts) ? projectFilterState.totalefforts[1] : ''}
                                                            onChange={handleFilterChange({ field: "totalefforts", scale: "max" })}
                                                            fullWidth
                                                            placeholder="Max Value"
                                                            sx={{ marginRight: "10px" }}
                                                            InputProps={{
                                                                sx: styles.textField,
                                                            }}
                                                        />
                                                    </Box>

                                                    {projectsCountError && (
                                                        <Typography color="error" variant="body2">
                                                            {projectsCountError}
                                                        </Typography>
                                                    )}
                                                    {/* </Box> */}
                                                </Collapse>
                                            )}
                                            {field.label === 'R&D Expense' && (
                                                <Collapse in={showRnDExpense}>
                                                    <Box display="flex" gap={3}>
                                                        <TextField
                                                            name="min"
                                                            type="number"
                                                            value={Array.isArray(projectFilterState?.rndExpense) ? projectFilterState.rndExpense[0] : ''}
                                                            onChange={handleFilterChange({ field: "rndExpense", scale: "min" })}
                                                            placeholder="Min Value"
                                                            fullWidth
                                                            InputProps={{
                                                                sx: styles.textField,
                                                            }}
                                                            InputLabelProps={{
                                                                style: { width: '100%', marginTop: "-10px" },
                                                            }}
                                                            error={!!positiveNumberError2}
                                                            helperText={positiveNumberError2 || ""}
                                                            FormHelperTextProps={{
                                                                sx: { textAlign: 'left', padding: 0, margin: 0, fontSize: '0.8rem', color: 'red' },
                                                            }}
                                                            sx={{ padding: '0px' }}
                                                        />
                                                        <TextField
                                                            name="max"
                                                            type="number"
                                                            value={Array.isArray(projectFilterState?.rndExpense) ? projectFilterState.rndExpense[1] : ''}
                                                            onChange={handleFilterChange({ field: "rndExpense", scale: "max" })}
                                                            fullWidth
                                                            placeholder="Max Value"
                                                            sx={{ marginRight: "10px" }}
                                                            InputProps={{
                                                                sx: styles.textField,
                                                            }}
                                                        />
                                                    </Box>
                                                    {projectsCountError2 && (
                                                        <Typography color="error" variant="body2">
                                                            {projectsCountError2}
                                                        </Typography>
                                                    )}
                                                </Collapse>
                                            )}
                                            {field.label === 'R&D Potential' && (
                                                <Collapse in={showRnDPotential}>
                                                    <Box display="flex" gap={3}>
                                                        <TextField
                                                            name="min"
                                                            type="number"
                                                            value={Array.isArray(projectFilterState?.rndPotential) ? projectFilterState.rndPotential[0] : ''}
                                                            onChange={handleFilterChange({ field: "rndPotential", scale: "min" })}
                                                            placeholder="Min Value"
                                                            fullWidth
                                                            InputProps={{
                                                                sx: styles.textField,
                                                            }}
                                                            error={!!positiveNumberError3}
                                                            helperText={positiveNumberError3 || ""}
                                                            FormHelperTextProps={{
                                                                sx: { textAlign: 'left', padding: 0, margin: 0, fontSize: '0.8rem', color: 'red' },
                                                            }}
                                                            sx={{ padding: '0px' }}
                                                        />
                                                        <TextField
                                                            name="max"
                                                            type="number"
                                                            value={Array.isArray(projectFilterState?.rndPotential) ? projectFilterState.rndPotential[1] : ''}
                                                            onChange={handleFilterChange({ field: "rndPotential", scale: "max" })}
                                                            fullWidth
                                                            placeholder="Max Value"
                                                            sx={{ marginRight: "10px" }}
                                                            InputProps={{
                                                                sx: styles.textField,
                                                            }}
                                                        />
                                                    </Box>
                                                    {projectsCountError3 && (
                                                        <Typography color="error" variant="body2">
                                                            {projectsCountError3}
                                                        </Typography>
                                                    )}
                                                </Collapse>
                                            )}
                                        </Box>
                                    ))}
                            </Box>
                        </AccordionDetails>
                    </Accordion>
                </Box>
                <Box sx={styles.footer}>
                    <ActionButton
                        label="Clear"
                        color={styles.clearButton.color}
                        onClick={clearFilters}
                    />
                    <ActionButton
                        label="Apply"
                        color={styles.applyButton.color}
                        onClick={applyFilters}
                    />
                </Box>
            </Box>
        </Drawer>
    );
}

export default CaseProjectFilters;

