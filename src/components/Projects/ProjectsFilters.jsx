import { Box, Accordion, AccordionDetails, Typography, Drawer, FormControlLabel, Checkbox, Collapse, TextField, InputBase, InputAdornment, } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { BaseURL } from "../../constants/Baseurl";
import { ProjectContext } from "../../context/ProjectContext";
import AccYearSelector from "../FilterComponents/AccYearSelector";
import CompanySelector from "../FilterComponents/CompanySelector";
import ActionButton from "../FilterComponents/ActionButton";
import { FilterListContext } from "../../context/FiltersListContext";
import { Authorization_header } from "../../utils/helper/Constant";
import SpocNameFilters from "../FilterComponents/SpocNameFilters";
import SpocEmailFilters from "../FilterComponents/SpocEmailFilters";
import DataGatheringSelect from "../FilterComponents/DataGatheringSelect";
import ProjectStatusSelect from "../FilterComponents/ProjectStatusSelect";
import SurveyStatusSelect from "../FilterComponents/SurveyStatusSelect";
const styles = {
  drawerPaper: {
    "& .MuiDrawer-paper": {
      height: "70.5%",
      display: "flex",
      flexDirection: "column",
      marginTop: "13rem",
      marginLeft: "20px",
      borderBottom: "1px solid #E4E4E4",
      borderTopLeftRadius: "10px",
      borderTopRightRadius: "10px",
      borderLeft: "1px solid #E4E4E4",
      overflow: "hidden",
    },
  },
  drawerContainer: {
    display: "flex",
    flexDirection: "column",
    marginTop: "-0%",
    flex: 1,
    overflow: "hidden",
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
    top: 0,
    zIndex: 1,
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
    overflowY: 'auto',
    // maxHeight: '300px',
    // padding: '15px',
  },
  footer: {
    display: "flex",
    justifyContent: "flex-end",
    padding: "8px",
    borderTop: "1px solid #E4E4E4",
    marginTop: "5px",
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
    mt: -1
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
function ProjectsFilters({ open, handleClose, onApplyFilters }) {
  const { projectFilterState, setProjectFilterState, clearProjectFilterTrigger, setIsProjectFilterApplied, triggerProjectClearFilters, fetchProjects } = useContext(ProjectContext);
  const [company, setCompany] = useState(projectFilterState.company);
  const [showCompany, setShowCompany] = useState(false);
  const [spocName, setSpocName] = useState(projectFilterState.spocName);
  const [spocNameList, setSpocNameList] = useState([]);
  const [showSpocName, setShowSpocName] = useState(false);
  const [spocEmail, setSpocEmail] = useState(projectFilterState.spocEmail);
  const [spocEmailList, setSpocEmailList] = useState([]);
  const [showSpocEmail, setShowSpocEmail] = useState(false);
  const [timesheetStatus, setTimesheetStatus] = useState(projectFilterState.s_timesheet_status);
  const [timesheetStatusList, setTimesheetStatusList] = useState([]);
  const [showTimesheetStatus, setShowTimesheetStatus] = useState(false);
  const [fteCostStatus, setFteCostStatus] = useState(projectFilterState.s_fte_cost_status);
  const [fteCostStatusList, setFteCostStatusList] = useState([]);
  const [showFteCostStatus, setShowteCostStatus] = useState(false);
  const [subconCostStatus, setSubconCostStatus] = useState(projectFilterState.s_subcon_cost_status);
  const [subconCostStatusList, setSubconCostStatusList] = useState([]);
  const [showSubconCostStatus, setShowSubconCostStatus] = useState(false);
  const [technicalInterviewStatus, setTechnicalInterviewStatus] = useState(projectFilterState.s_technical_interview_status);
  const [technicalInterviewStatusList, setTechnicalInterviewStatusList] = useState([]);
  const [showTechnicalInterviewStatus, setShowTechnicalInterviewStatus] = useState(false);
  const [dataGathering, setDataGathering] = useState(projectFilterState.s_subcon_cost_status);
  const [dataGatheringList, setDataGatheringList] = useState([]);
  const [showDataGathering, setShowDataGathering] = useState(false);
  const [projectStatus, setProjectStatus] = useState(projectFilterState.s_project_status);
  const [projectStatusList, setProjectStatusList] = useState([]);
  const [showProjectStatus, setShowProjectStatus] = useState(false);
  const [surveyStatus, setSurveyStatus] = useState(projectFilterState.surveyStatus);
  const [surveyStatusList, setSurveyStatusList] = useState([]);
  const [showSurveyStatus, setShowSurveyStatus] = useState(false);
  const [fiscalYear, setAccYear] = useState(projectFilterState.fiscalYear);
  const [accountingYearList, setAccountingYearList] = useState([]);
  const [showAccountingYear, setShowAccountingYear] = useState(false);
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
    // { label: 'Data Gathering' },
    // { label: 'Project Status' },
    // { label: 'Survey Status' },
    // { label: 'Timesheet Status' },
    // { label: 'Cost Status - Employee' },
    // { label: 'Cost Status - Sub-Con' },
    // { label: 'Technical Interview Status' },
    // { label: 'Technical Summary Status' },
    // { label: 'Financial Summary Status' },
    // { label: 'Claims Form Status' },
    // { label: 'Final Review Status' },
    // { label: 'Last Updated By' },
    // { label: 'Total Expense' },
    // { label: 'R&D Expense' },
    { label: 'R&D (%) - Potential' },
    // { label: 'FTE Cost' },
    // { label: 'Subcon Cost' },
    // { label: 'Total Project Cost' },
    // { label: 'QRE FTE' },
    // { label: 'QRE Subcon' },
    // { label: 'Total QRE' },
    // { label: 'R&D Credits' },
    // { label: 'Total Hours' },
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
        if (field === "totalExpense") {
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
          if (field === "totalExpense") {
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
            if (field === "totalExpense") {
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
  useEffect(() => {
    const updatedCompanyId = Array.isArray(company) ? company.map(c => c.companyId) : undefined;
    const updatedSpocNameId = spocNameList?.find((proj) => proj?.name === spocName)?.spocNameId;
    const updatedSpocEmailId = spocEmailList?.find((proj) => proj?.name === spocEmail)?.spocEmailId;
    const updatedAccountingYearId = accountingYearList?.find((proj) => proj?.name === fiscalYear)?.accYearId;
    const updateDataGatheringId = dataGatheringList?.find((proj) => proj?.name === dataGathering)?.dataGatheringId;
    const updateProjectStatusId = projectStatusList?.find((proj) => proj?.name === projectStatus)?.projectStatusId;
    const updateSurveyStatusId = surveyStatusList?.find((proj) => proj?.name === surveyStatus)?.surveyStatusId;
    // const updatedSpocEmailId = spocEmailList?.find((proj) => proj?.name === timesheetStatus)?.timesheetStatusId;
    // const updatedSpocEmailId = spocEmailList?.find((proj) => proj?.name === fteCostStatus)?.fteCostStatusId;
    // const updatedSpocEmailId = spocEmailList?.find((proj) => proj?.name === subconCostStatus)?.subconCostStatusId;
    // const updatedSpocEmailId = spocEmailList?.find((proj) => proj?.name === technicalInterviewStatus)?.technicalInterviewStatusId;


    setProjectFilterState(prev => ({
      ...prev,
      companyId: updatedCompanyId,
      company,
      spocNameId: [updatedSpocNameId],
      spocName,
      spocEmailId: [updatedSpocEmailId],
      spocEmail,
      accYearId: [updatedAccountingYearId],
      fiscalYear,
      dataGatheringId: [updateDataGatheringId],
      dataGathering,
      projectStatusId: [updateProjectStatusId],
      projectStatus,
      surveyStatusId: [updateSurveyStatusId],
      surveyStatus,
    }));
  }, [company, clientList, spocName, spocEmail, spocNameList, spocEmailList, fiscalYear, dataGathering, dataGatheringList, projectStatus, projectStatusList, surveyStatus, surveyStatusList]);

  const fetchProjectsList = async () => {
    try {
      const url = `${BaseURL}/api/v1/projects/get-projects-filter-values`;
      const response = await axios.get(url, Authorization_header());
      const data = response?.data?.data || {};
      setCompany(data?.companyIds || []);
      setSpocNameList(data?.spocNames || []);
      setSpocEmailList(data?.spocEmails || []);
      setDataGatheringList(data?.dataGathering || []);
      setProjectStatusList(data?.projectStatus || []);
      setSurveyStatusList(data?.surveyStatus || []);
      setAccountingYearList(data?.fiscalYears || []);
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
      setAccYear([]);
      setSpocName([]);
      setSpocEmail([]);
      setDataGathering([]);
      setProjectStatus([]);
      setSurveyStatus([]);
      setProjectFilterState({
        companyId: [],
        accountingYear: [],
        fiscalYear: [],
        company: [],
        project: [],
        spocName: [],
        spocEmail: [],
        dataGathering: [],
        projectStatus: [],
        surveyStatus: [],
        totalExpense: [0, null],
        rndExpense: [0, null],
        rndPotential: [null, null],
      });
      setShowCompany(false);
      setShowSpocName(false);
      setShowSpocEmail(false);
      setShowTotalExpense(false);
      setShowRnDExpense(false);
      setShowRnDPotential(false);
      setShowDataGathering(false);
      setShowProjectStatus(false);
      setShowSurveyStatus(false);
    }
  }, [clearProjectFilterTrigger]);

  let projectsOptions;
  useEffect(() => {
    const shouldFetchWithFiltersProjects =
      projectFilterState.company?.length > 0 ||
      projectFilterState.spocName?.length > 0 ||
      projectFilterState.spocEmail?.length > 0 ||
      projectFilterState.dataGathering?.length > 0 ||
      projectFilterState.projectStatus?.length > 0 ||
      projectFilterState.surveyStatus?.length > 0 ||
      projectFilterState.fiscalYears?.length > 0 ||
      projectFilterState.totalExpense?.length > 0 ||
      projectFilterState.rndExpense?.length > 0 ||
      projectFilterState.rndPotential?.length > 0;
    if (shouldFetchWithFiltersProjects) {
      projectsOptions = {
        ...(projectFilterState.companyId?.length > 0 && {
          companyIds: projectFilterState.companyId,
        }),
        ...(projectFilterState.spocName?.length > 0 && {
          spocName: projectFilterState.spocName,
        }),
        ...(projectFilterState.spocEmail?.length > 0 && {
          spocEmail: projectFilterState.spocEmail,
        }),
        ...(projectFilterState.dataGathering?.length > 0 && {
          dataGathering: projectFilterState.dataGathering,
        }),
        ...(projectFilterState.projectStatus?.length > 0 && {
          projectStatus: projectFilterState.projectStatus,
        }),
        ...(projectFilterState.surveyStatus?.length > 0 && {
          surveyStatus: projectFilterState.surveyStatus,
        }),
        ...(projectFilterState.fiscalYears?.length > 0 && {
          fiscalYears: projectFilterState.fiscalYears,
        }),
        ...(projectFilterState.totalExpense && {
          minTotalExpense: projectFilterState.totalExpense[0],
        }),
        ...(projectFilterState.totalExpense && {
          maxTotalExpense: projectFilterState.totalExpense[1],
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
    setAccYear([]);
    setSpocName([]);
    setSpocEmail([]);
    setDataGathering([]);
    setProjectStatus([]);
    setSurveyStatus([]);
    setSearchTerm('');
    setProjectFilterState({
      companyId: [],
      portfolioId: [],
      accountingYear: [],
      fiscalYear: [],
      company: [],
      project: [],
      spocName: [],
      spocEmail: [],
      dataGathering: [],
      projectStatus: [],
      surveyStatus: [],
      totalExpense: [0, null],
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
    setShowAccountingYear(false);
  };

  const applyFilters = () => {
    const filters = {
      ...(company.length > 0 && { companyId: company.map(c => c.companyId) }),
      ...(fiscalYear?.length > 0 && { fiscalYear }),
      ...(spocName?.length > 0 && { spocName }),
      ...(spocEmail?.length > 0 && { spocEmail }),
      ...(dataGathering?.length > 0 && { dataGathering }),
      ...(projectStatus?.length > 0 && { projectStatus }),
      ...(surveyStatus?.length > 0 && { surveyStatus }),
      ...(projectFilterState.totalExpense && {
        minTotalExpense: projectFilterState.totalExpense[0],
        maxTotalExpense: projectFilterState.totalExpense[1],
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

    fetchProjects(filters);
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
        <Box sx={{
          ...styles.header,
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}>
          <Typography sx={styles.title}>
            Project Filter
          </Typography>
        </Box>
        <Box sx={{
          position: 'sticky',
          top: "10px",
          zIndex: 9,
        }}>
          <InputBase
            type="text"
            placeholder="Search Field Here..."
            startAdornment={
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            }
            value={searchTerm}
            onChange={handleSearchInputChange}
            sx={styles.inputStyle}
          />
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
                                  : field.label === "Fiscal year"
                                    ? showAccountingYear
                                    : field.label === "SPOC Name"
                                      ? showSpocName
                                      : field.label === "SPOC Email"
                                        ? showSpocEmail
                                        : field.label === "Data Gathering"
                                          ? showDataGathering
                                          : field.label === "Project Status"
                                            ? showProjectStatus
                                            : field.label === "Survey Status"
                                              ? showSurveyStatus
                                              : field.label === "Total Expense"
                                                ? showTotalExpense
                                                : field.label === "R&D Expense"
                                                  ? showRnDExpense
                                                  : field.label === "R&D (%) - Potential"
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
                                } else if (field.label === "Fiscal year") {
                                  if (e.target.checked) {
                                    setShowAccountingYear(true);
                                  } else {
                                    setShowAccountingYear(false);
                                    setAccYear([]);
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
                                } else if (field.label === "Data Gathering") {
                                  if (e.target.checked) {
                                    setShowDataGathering(true);
                                  } else {
                                    setShowDataGathering(false);
                                    setDataGathering([]);
                                  }
                                } else if (field.label === "Project Status") {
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
                                } else if (field.label === "Total Expense") {
                                  if (e.target.checked) {
                                    setShowTotalExpense(true);
                                  } else {
                                    setShowTotalExpense(false);
                                    setProjectFilterState(prev => ({
                                      ...prev,
                                      totalExpense: [0, null],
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
                                } else if (field.label === "R&D (%) - Potential") {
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
                      {field.label === 'Fiscal year' && (
                        <Collapse in={showAccountingYear}>
                          <AccYearSelector fiscalYear={fiscalYear} setAccountingYear={setAccYear} accountingYearLis={accountingYearList} />
                        </Collapse>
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
                      {field.label === 'Data Gathering' && (
                        <Collapse in={showDataGathering}>
                          <DataGatheringSelect dataGathering={dataGathering} dataGatheringList={dataGatheringList} setDataGathering={setDataGathering} />
                        </Collapse>
                      )}
                      {field.label === 'Project Status' && (
                        <Collapse in={showProjectStatus}>
                          <ProjectStatusSelect projectStatus={projectStatus} projectStatusList={projectStatusList} setProjectStatus={setProjectStatus} />
                        </Collapse>
                      )}
                      {field.label === 'Survey Status' && (
                        <Collapse in={showSurveyStatus}>
                          <SurveyStatusSelect
                            surveyStatus={surveyStatus}
                            surveyStatusList={surveyStatusList}
                            setSurveyStatus={setSurveyStatus}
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
                      {field.label === 'Total Expense' && (
                        <Collapse in={showTotalExpense}>
                          <Box display="flex" gap={3}>
                            <TextField
                              name="min"
                              type="number"
                              value={Array.isArray(projectFilterState?.totalExpense) ? projectFilterState.totalExpense[0] : ''}
                              onChange={handleFilterChange({ field: "totalExpense", scale: "min" })}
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
                              value={Array.isArray(projectFilterState?.totalExpense) ? projectFilterState.totalExpense[1] : ''}
                              onChange={handleFilterChange({ field: "totalExpense", scale: "max" })}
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
                      {field.label === 'R&D (%) - Potential' && (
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

export default ProjectsFilters;

