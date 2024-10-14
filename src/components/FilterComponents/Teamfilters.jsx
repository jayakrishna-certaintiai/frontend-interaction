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
import ActionButton from "../FilterComponents/ActionButton";
import { Authorization_header } from "../../utils/helper/Constant";
import StatusFilter from "./StatusFilter";
import { useFormik } from "formik";
import { ProjectContext } from "../../context/ProjectContext";
import SentToFilters from "./SentToFilters";
import TeamMemberSelector from "./TeamMemberSelector";
import ProjectRolesSelector from "./ProjectRolesSelector";

const triangleStyle = {
    display: 'inline-block',
    width: 0,
    height: 0,
    marginTop: "5px",
    marginRight: '10px',
    borderLeft: '8px solid transparent',
    borderRight: '8px solid transparent',
    borderBottom: '12px solid black',
    transition: 'transform 0.3s ease',
};

const styles = {
    drawerPaper: {
        "& .MuiDrawer-paper": {
            height: "37%",
            display: "flex",
            flexDirection: "column",
            marginTop: "20rem",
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
        width: "120px",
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

function Teamfilters({ open, handleClose, projectId, page, onApplyFilters, fetchTeamData }) {
    const {
        projectFilterState,
        setProjectFilterState,
        clearProjectFilterTrigger,
        setIsProjectFilterApplied,
        triggerProjectClearFilters,
    } = useContext(ProjectContext);
    const [createdOn, setCreatedOn] = useState(projectFilterState.createdOn);
    const [showCreatedOn, setShowCreatedOn] = useState(false);
    const [projectRoles, setProjectRoles] = useState(projectFilterState.projectRoles || []);
    const [projectRolesList, setProjectRolesList] = useState([]);
    const [showProjectRoles, setShowProjectRoles] = useState(false);
    const [caseId, setCaseId] = useState(projectFilterState.caseId);
    const [caseIdList, setCaseIdList] = useState([]);
    const [currentPageProjects, setCurrentPageProjects] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(20);
    const [filteredRows, setFilteredRows] = useState([]);
    const [isAccordionOpen, setIsAccordionOpen] = useState(false);
    const [projectsCountError, setProjectsCountError] = useState('');
    const [positiveNumberError, setPositiveNumberError] = useState('');
    const [dateError, setDateError] = useState("");
    const [responseDateError, setResponseDateError] = useState("");
    const [showdateError, setShowDateError] = useState(false);
    const [names, setNames] = useState(projectFilterState.names || []);
    const [namesList, setNamesList] = useState([]);
    const [showNames, setShowNames] = useState(false);
    const [showSentDate, setShowSentDate] = useState(false);
    const [showResponseDate, setShowResponseDate] = useState(false);
    const [sentStartDate, setSentStartDate] = useState('');
    const [sentEndDate, setSentEndDate] = useState('');
    const [responseReceivedStartDate, setResponseReceivedStartDate] = useState('');
    const [responseReceivedEndDate, setResponseReceivedEndDate] = useState('');
    const [showSentStartDate, setShowSentStartDate] = useState(false);
    const [showSentEndDate, setShowSentEndDate] = useState(false);
    const [showResponseReceivedEndDate, setShowResponseReceivedEndDate] = useState(false);
    const [showResponseReceivedStartDate, setShowResponseReceivedStartDate] = useState(false);

    const [searchTerm, setSearchTerm] = useState('');
    const filterFields = [
        { label: 'Member Name' },
        { label: 'Project Role' },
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

    const currentData = filteredRows?.slice(
        (currentPageProjects - 1) * itemsPerPage,
        currentPageProjects * itemsPerPage
    );

    while (currentData?.length < itemsPerPage) {
        currentData?.push({});
    }

    useEffect(() => {
        const updateCaseId = caseIdList?.find((c) => c?.name === caseId)?.caseIds;
        const updatedNameId = namesList?.find((proj) => proj?.name === names)?.namesId;
        const updatedProjectRolesId = projectRolesList?.find((proj) => proj?.name === projectRoles)?.projectRolesId;
        setProjectFilterState(prev => ({
            ...prev,
            caseIds: [updateCaseId],
            caseId,
            namesId: [updatedNameId],
            names,
            projectRolesId: [updatedProjectRolesId],
            projectRoles,
            sentStartDate,
            sentEndDate,
            responseReceivedStartDate,
            responseReceivedEndDate,
        }));
    }, [caseId, names, namesList, projectRoles, projectRolesList, sentStartDate,
        sentEndDate,
        responseReceivedStartDate,
        responseReceivedEndDate]);

    const fetchFilterTeamList = async () => {
        try {
            const url = `${BaseURL}/api/v1/projects/get-team-filter-values?projectId=${projectId}`;
            const response = await axios.get(url, Authorization_header());
            const data = response?.data?.data || {};
            setNamesList(data?.names || []);
            setProjectRolesList(data?.projectRoles || []);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchFilterTeamList();
    }, [projectFilterState.companyIds]);

    useEffect(() => {
        if (clearProjectFilterTrigger) {
            setSentStartDate([]);
            setSentEndDate([]);
            setResponseReceivedStartDate([]);
            setResponseReceivedEndDate([]);
            setProjectRoles([]);
            setDateError([]);
            setNames([]);
            setResponseDateError([]);
            setProjectFilterState({
                projectId: [],
                caseId: [],
                sentBy: [],
                projectRoles: [],
                names: [],
                sentStartDate: [],
                sentEndDate: [],
                responseReceivedStartDate: [],
                responseReceivedEndDate: [],
            });
            setShowDateError(false);
            setShowSentStartDate(false);
            setShowResponseReceivedEndDate(false);
            setShowSentEndDate(false);
            setShowResponseReceivedStartDate(false);
            setShowNames(false);
            setShowProjectRoles(false);
            setShowResponseDate(false);

        }
    }, [clearProjectFilterTrigger]);

    let projectsOptions;
    useEffect(() => {
        const shouldFetchWithFiltersProjects =
            projectFilterState.projectId?.length > 0 ||
            projectFilterState.caseId?.length > 0 ||
            projectFilterState.projectRoles?.length > 0 ||
            projectFilterState.names?.length > 0;
        if (shouldFetchWithFiltersProjects) {
            projectsOptions = {
                ...(projectFilterState.caseId?.length > 0 && {
                    caseId: projectFilterState.caseId,
                }),
                ...(projectFilterState.projectId?.length > 0 && {
                    projectId: projectFilterState.projectId,
                }),
                ...(projectFilterState.names?.length > 0 && {
                    names: projectFilterState.names,
                }),
                ...(projectFilterState.projectRoles?.length > 0 && {
                    projectRoles: projectFilterState.projectRoles,
                }),
            };
        }
    }, [projectFilterState]);

    const clearFilters = () => {
        setSearchTerm('');
        setNames([]);
        setDateError([]);
        setProjectRoles([]);
        setResponseDateError([]);
        setProjectFilterState({
            projectId: [],
            names: [],
            projectRoles: [],
            sentStartDate: '',
            sentEndDate: '',
            responseReceivedStartDate: '',
            responseReceivedEndDate: '',
        });
        setPositiveNumberError('');
        setProjectsCountError('');
        fetchTeamData();
        onApplyFilters({});
        triggerProjectClearFilters();
        setIsProjectFilterApplied(false);
        setShowDateError(false);
    };

    const applyFilters = () => {
        const filters = {
            ...(names?.length > 0 && { names }),
            ...(projectRoles?.length > 0 && { projectRoles }),
        };
        fetchTeamData(filters);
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
                        Team Member Filter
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
                                                                field.label === "Member Name"
                                                                    ? showNames
                                                                    : field.label === "Project Role"
                                                                        ? showProjectRoles
                                                                        : false
                                                            }
                                                            onChange={(e) => {
                                                                if (field.label === "Member Name") {
                                                                    setNames([]);
                                                                    if (e.target.checked) {
                                                                        setShowNames(true);
                                                                    } else {
                                                                        setShowNames(false);
                                                                    }
                                                                }
                                                                else if (field.label === "Project Role") {
                                                                    setProjectRoles([]);
                                                                    if (e.target.checked) {
                                                                        setShowProjectRoles(true);
                                                                    } else {
                                                                        setShowProjectRoles(false);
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
                                            {field.label === 'Member Name' && (
                                                <Collapse in={showNames}>
                                                    <TeamMemberSelector
                                                        teamName={names}
                                                        teamNameList={namesList}
                                                        setTeamName={setNames}
                                                    />
                                                </Collapse>
                                            )}
                                            {field.label === 'Project Role' && (
                                                <Collapse in={showProjectRoles}>
                                                    <ProjectRolesSelector
                                                        projectRoles={projectRoles}
                                                        projectRolesList={projectRolesList}
                                                        setProjectRoles={setProjectRoles}
                                                    />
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

export default Teamfilters;

