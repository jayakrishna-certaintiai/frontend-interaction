import { Box, CircularProgress, InputAdornment, InputBase, InputLabel, Table, TableContainer, TablePagination, Drawer, Badge } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react';
import SearchIcon from "@mui/icons-material/Search";
import MiniTableHeader from '../../Common/MiniTableHeader';
import CaseSummaryListing from './CaseSummaryListing';
import axios from 'axios';
import { BaseURL } from '../../../constants/Baseurl';
import { CaseContext } from '../../../context/CaseContext';
import { Authorization_header } from '../../../utils/helper/Constant';
import FormatDatetime from '../../../utils/helper/FormatDatetime';
import { HiFilter } from "react-icons/hi";
import { areFiltersApplied } from "../../../utils/helper/AreFiltersApplied";
import CaseSurveyFilters from '../../FilterComponents/CaseSurveyFilters';
import SummarySelector from '../../FilterComponents/SummarySelector';


const columns = [
    "Technical Summary ID",
    "Summary History",
    "Project ID",
    "Project Name",
    "Project Code",
    "Status",
    "Created On",
    "Created By",
];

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
};

const TechnicalSummaryListing = ({ onApplyFilters, documentType = "", handleShowSummaryListing, getTechnicalSummaryId, usedfor, caseId, projectId }) => {
    const {

        caseFilterState,
        filterCaseSurveysList,
        setCurrentState,
        currentState,
        setCaseFilterState,
        triggerCaseClearFilters,
        setIsCaseFilterApplied,
        summaryData,
    } = useContext(CaseContext);
    const [search, setSearch] = useState("");
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [filteredData, setFilteredData] = useState([]);
    const [currentPageNumber, setCurrentPageNumber] = useState(0);
    const [summaryDatas, setSummaryData] = useState([]);
    const [loader, setLoader] = useState(false);
    const [technicalSummarySortParams, setTechnicalSummarySortParams] = useState({ sortField: null, sortOrder: null });
    const [filterClicked, setFilterClicked] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [filterPanelOpen, setFilterPanelOpen] = useState(false);
    const [page, setPage] = React.useState(0);

    const getTechnicalSummarySortParams = ({ sortField, sortOrder }) => {
        setTechnicalSummarySortParams({ sortField: sortField, sortOrder: sortOrder });
    }

    const getSummaryListing = async (filters = {}) => {
        let url_suffix = '';
        if (usedfor === 'case') {
            url_suffix = `caseId=${caseId}`;
        } else if (usedfor === 'project') {
            url_suffix = `projectIdentifier=${projectId}`;
        }

        // Construct the URL query parameters
        const queryParams = new URLSearchParams();

        // Add sorting parameters if available
        if (technicalSummarySortParams?.sortField) {
            queryParams.append("sortField", technicalSummarySortParams.sortField);
        }

        if (technicalSummarySortParams?.sortOrder) {
            queryParams.append("sortOrder", technicalSummarySortParams.sortOrder);
        }

        // Add filters if available
        if (filters.caseId && filters.caseId.length > 0) {
            queryParams.append("caseId", filters.caseId);
        }

        if (filters.projectId && filters.projectId.length > 0) {
            queryParams.append("projectId", filters.projectId);
        }

        if (filters.caseProjectNames && filters.caseProjectNames.length > 0) {
            queryParams.append("caseProjectNames", JSON.stringify(filters.caseProjectNames));
        }

        if (filters.status && filters.status.length > 0) {
            queryParams.append("status", JSON.stringify(filters.status));
        }

        if (filters.projectCodes && filters.projectCodes.length > 0) {
            queryParams.append("projectCodes", JSON.stringify(filters.projectCodes));
        }

        const queryString = queryParams.toString();
        const url = `${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/summary-list?${url_suffix}${queryString ? `&${queryString}` : ""}`;

        const payload = { headers: Authorization_header().headers };
        setLoader(true);

        try {
            const response = await axios.get(url, payload);
            setSummaryData(response?.data?.data || []);
            setLoader(false);
        } catch (error) {
            setLoader(false);
            console.error(error);
        }
    };

    useEffect(() => {
        getSummaryListing();
    }, [caseId, projectId]);

    const handleSearch = (value) => {
        setSearch(value);
    };

    useEffect(() => {
        const filtered = summaryDatas.filter((data) =>
            data?.TechnicalSummaryIdentifier?.toLowerCase().includes(search.toLowerCase()) ||
            data?.ProjectId?.toLowerCase().includes(search.toLowerCase()) ||
            data?.projectCode?.toString()?.toLowerCase().includes(search.toLowerCase()) ||
            data?.Status?.toString()?.toLowerCase()?.trim().includes(search.toLowerCase()) ||
            data?.ProjectName?.toLowerCase().includes(search.toLowerCase()) ||
            data?.TaxConsultantName?.toLowerCase().includes(search.toLowerCase()) ||
            data?.GeneratedOn?.toLowerCase().includes(search.toLowerCase()) ||
            data?.GeneratedBy?.toLowerCase().includes(search.toLowerCase()) ||
            FormatDatetime(data?.GeneratedOn)?.toLowerCase()?.trim()?.includes(search.toLowerCase()) ||
            data?.LastEditedOn?.toLowerCase().includes(search.toLowerCase())
        );
        const newData = filtered.slice(currentPageNumber * rowsPerPage, currentPageNumber * rowsPerPage + rowsPerPage);
        setFilteredData(newData);
    }, [summaryDatas, search, rowsPerPage, currentPageNumber]);

    useEffect(() => {
        const filtered = summaryData.filter((data) =>
            data?.TechnicalSummaryIdentifier?.toLowerCase().includes(search.toLowerCase()) ||
            data?.ProjectId?.toLowerCase().includes(search.toLowerCase()) ||
            data?.projectCode?.toString()?.toLowerCase().includes(search.toLowerCase()) ||
            data?.Status?.toString()?.toLowerCase()?.trim().includes(search.toLowerCase()) ||
            data?.ProjectName?.toLowerCase().includes(search.toLowerCase()) ||
            data?.TaxConsultantName?.toLowerCase().includes(search.toLowerCase()) ||
            data?.GeneratedOn?.toLowerCase().includes(search.toLowerCase()) ||
            data?.GeneratedBy?.toLowerCase().includes(search.toLowerCase()) ||
            FormatDatetime(data?.GeneratedOn)?.toLowerCase()?.trim()?.includes(search.toLowerCase()) ||
            data?.LastEditedOn?.toLowerCase().includes(search.toLowerCase())
        );
        const newData = filtered.slice(currentPageNumber * rowsPerPage, currentPageNumber * rowsPerPage + rowsPerPage);
        setFilteredData(newData);
    }, [summaryData, search, rowsPerPage, currentPageNumber]);

    const handlePageChange = (event, value) => {
        setCurrentPageNumber(value);
    };

    const handleRowsPerPageChange = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setCurrentPageNumber(0);
    };

    const filteredColumns = (usedfor === 'project')
        ? columns.filter(column => column !== "Summary History")
        : columns;

    const tableData = {
        columns: filteredColumns
    };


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

    useEffect(() => {
        const shouldFetchWithFiltersProjects =
            caseFilterState.projectId?.length > 0 ||
            caseFilterState.caseId?.length > 0 ||
            caseFilterState.caseProjectNames?.length > 0 ||
            caseFilterState.status?.length > 0 ||
            caseFilterState.projectCodes?.length > 0;

        let options = {};

        if (shouldFetchWithFiltersProjects) {
            options = {
                ...(caseFilterState.caseId?.length > 0 && {
                    caseId: caseFilterState.caseId,
                }),
                ...(caseFilterState.projectId?.length > 0 && {
                    projectId: caseFilterState.projectId,
                }),
                ...(caseFilterState.caseProjectNames?.length > 0 && {
                    caseProjectNames: caseFilterState.caseProjectNames,
                }),
                ...(caseFilterState.status?.length > 0 && {
                    status: caseFilterState.status,
                }),
                ...(caseFilterState.projectCodes?.length > 0 && {
                    projectCodes: caseFilterState.projectCodes,
                }),
            };
        }

        // Call the fetch function with both filters and sort params
        getSummaryListing(options);

    }, [currentState, technicalSummarySortParams]); // Add technicalSummarySortParams as a dependency

    const applyFiltersAndFetch = (filters) => {
        if (areFiltersApplied(appliedFilters)) {
            getSummaryListing(filters);
        } else {
            // toast.error("Please select at least one filter.");
            getSummaryListing(filters);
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
        if (Array.isArray(caseFilterState?.caseProjectCodes)) {
            if (caseFilterState.caseProjectCodes.some(caseProjectCodes => caseProjectCodes?.trim() !== "")) {
                count += 1;
            }
        }
        if (Array.isArray(caseFilterState?.status)) {
            if (caseFilterState.status.some(status => status?.trim() !== "")) {
                count += 1;
            }
        }
        if (Array.isArray(caseFilterState?.createdOnStartDate)) {
            if (caseFilterState.createdOnStartDate.some(createdOnStartDate => createdOnStartDate?.trim() !== "")) {
                count += 1;
            }
        }
        if (Array.isArray(caseFilterState?.createdOnEndDate)) {
            if (caseFilterState.createdOnEndDate.some(createdOnEndDate => createdOnEndDate?.trim() !== "")) {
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
            <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1, display: "flex", flexDirection: "column" }}>
                <Box sx={{ px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.3rem 0.3rem" }}>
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
                    <InputLabel sx={styles.label}>Technical Summary</InputLabel>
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
                            <SummarySelector
                                handleClose={handleFilterPanelClose}
                                open={filterPanelOpen}
                                page={page}
                                documentType={documentType}
                                onApplyFilters={applyFiltersAndFetch}
                                style={{ position: 'absolute', left: 0 }}
                            />
                        )}
                    </Drawer>
                    <InputBase type="text" placeholder="search..." onChange={(e) => { handleSearch(e.target.value) }} startAdornment={<InputAdornment position='start'><SearchIcon sx={styles.searchIconStyle} /></InputAdornment>} sx={{ ...styles.inputBase, width: "40%", alignItems: "right" }} />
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
                        <MiniTableHeader tableData={tableData} usedfor={usedfor} fetchSortParams={getTechnicalSummarySortParams} />
                        <CaseSummaryListing handleShowSummaryListing={handleShowSummaryListing} getTechnicalSummaryId={getTechnicalSummaryId} rowData={filteredData} usedfor={usedfor} />
                    </Table>
                    {loader && (
                        <div style={{ display: "flex", justifyContent: "center", marginTop: "50px", minHeight: "380px" }}>
                            <CircularProgress sx={{ color: "#00A398" }} />
                        </div>
                    )}
                    {filteredData.length === 0 && !loader && (
                        <div style={{ display: "flex", justifyContent: "center", marginTop: "50px", minHeight: "380px" }}>
                            No Technical Summary found.
                        </div>
                    )}
                </TableContainer>

                <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    component="div"
                    count={summaryData.length}
                    rowsPerPage={rowsPerPage}
                    page={currentPageNumber}
                    onPageChange={handlePageChange}
                    onRowsPerPageChange={handleRowsPerPageChange}
                />
            </Box>
        </>
    );
};

export default TechnicalSummaryListing;

