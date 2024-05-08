import SearchIcon from "@mui/icons-material/Search";
import {
    Box,
    Button,
    CircularProgress,
    InputLabel,
    Menu,
    MenuItem,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    Tooltip,
} from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { BaseURL } from "../../../constants/Baseurl";
import ProjectTableCell from "../../Common/ProjectTableCell";
import ContactTableCell from "../../Common/ContactTableCell";
import CaseAddProjectModal from "./CaseAddProjectModal";
import { CaseContext } from "../../../context/CaseContext";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const styles = {
    flexBoxItem: {
        display: "flex",
        justifyContent: "space-between",
        px: 2,
    },
    label: {
        color: "#404040",
        fontSize: "14px",
        fontWeight: 600,
    },
    inputBase: {
        borderRadius: "20px",
        height: "40px",
        border: "1px solid #E4E4E4",
        pl: 1,
        width: "200px",
    },
    iconStyle: { fontSize: "17px", color: "#00A398" },
    paperStyle: {
        display: "flex",
        flexDirection: "column",
        // gap: "0 2rem",
        margin: "auto",
        maxWidth: "100%",
    },
    titleStyle: {
        textAlign: "left",
        fontWeight: 600,
        fontSize: "13px",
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
    buttonStyle: {
        mr: 1,
        borderRadius: "20px",
        textTransform: "capitalize",
        backgroundColor: "#9F9F9F",
        "&:hover": { backgroundColor: "#9F9F9F" },
    },
    uploadButtonStyle: {
        borderRadius: "20px",
        textTransform: "capitalize",
        backgroundColor: "#00A398",
        "&:hover": { backgroundColor: "#00A398" },
    },
    modalStyle: {
        display: "flex",
    },
    innerBox: {
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        cursor: "pointer",
    },
    buttonBox: {
        mt: 1,
        display: "flex",
        justifyContent: "flex-end",
        px: 2,
        mb: 2,
    },
    searchIconStyle: {
        color: "#9F9F9F",
        ml: "3px",
        mr: "-3px",
        width: "20px",
        height: "20px",
    },
    cellStyle: {
        whiteSpace: "nowrap",
        borderRight: "1px solid #ddd",
        textAlign: "center",
        fontSize: "13px",
        py: 1,
    },
    headerRowStyle: {
        backgroundColor: "rgba(64, 64, 64, 0.1)",
    },
    topBoxStyle: {
        borderBottom: "1px solid #E4E4E4",
        px: 2.5,
        textAlign: "left",
        py: 1,
    },
};

const CaseProjectsTab = ({ company }) => {
    const [search, setSearch] = useState("");
    const [filteredProject, setFilteredProject] = useState([]);
    const [caseProjects, setCaseProjects] = useState(null);
    const [page, setPage] = React.useState(0);
    const [rowsPerPage, setRowsPerPage] = React.useState(5);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(true);
    const { selectedCase } = useContext(CaseContext);
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(null);

    const handleSubmenuClick = (event, index) => {
        setAnchorEl(event.currentTarget);
        setSelectedIndex(index);
    };

    const handleAnchorClose = () => {
        setAnchorEl(null);
        setSelectedIndex(null);
    };

    const fetchAddedCaseProjects = async () => {
        setAnchorEl(null);
        setSelectedIndex(null);
        setLoading(true);
        setCaseProjects([]);
        try {
            if (company) {
                const response3 = await axios.get(
                    `${BaseURL}/api/v1/case/${localStorage.getItem(
                        "userid"
                    )}/${selectedCase?.caseId}/projects`
                );
                setCaseProjects(response3.data.data);
                setLoading(false);
                setPage(0);
            } else {
                console.error("CaseId not available in data object");
                setLoading(false);
                setCaseProjects([]);
                setPage(0);
            }
        } catch (error) {
            console.error(error);
            setLoading(false);
            setCaseProjects([]);
            setPage(0);
        }
    };

    const handleRemoveProject = async (projectId) => {
        try {
            const response = await axios.put(
                `${BaseURL}/api/v1/case/${localStorage.getItem(
                    "userid"
                )}/projects/${projectId}/remove`
            );
            if (response?.data?.success) fetchAddedCaseProjects();
        } catch (error) {
            console.error(error);
        }
    }

    const handleFlagProject = async (projectId, caseFlag) => {
        try {
            const response = await axios.post(
                `${BaseURL}/api/v1/case/${localStorage.getItem(
                    "userid"
                )}/caseFlag`,
                { projectId: projectId, caseId: selectedCase?.caseId, caseFlag: !caseFlag }
            );
            if (response?.data?.success) fetchAddedCaseProjects();
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchAddedCaseProjects();
    }, [selectedCase]);

    useEffect(() => {
        if (caseProjects) {
            const filteredData = caseProjects?.filter(
                (task) =>
                    task?.projectName?.toLowerCase()?.includes(search?.toLowerCase()) ||
                    task?.projectId?.toString()?.includes(search)
            );
            setFilteredProject(filteredData);
        }
    }, [caseProjects, search]);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleModalClose = () => {
        setOpen(!open);
    }
    return (
        <>
            <CaseAddProjectModal
                open={open}
                company={company}
                handleClose={handleModalClose}
                caseProjects={caseProjects}
                fetchAddedCaseProjects={fetchAddedCaseProjects}
            />
            <Paper sx={{ ...styles.paperStyle, ...(!open ? { display: "none" } : {}) }}>
                <Box sx={{ px: 2, display: "flex", alignItems: "center", justifyContent: "space-between", margin: "0.3rem 0.3rem" }}>
                    <InputLabel sx={styles.label}>
                        Case Projects
                    </InputLabel>
                    <Button
                        variant="contained"
                        sx={styles.uploadButtonStyle}
                        onClick={() => handleModalClose()}
                    >
                        + Projects
                    </Button>
                </Box>
                <Box sx={{ px: 2 }}>
                    <TableContainer sx={{ height: 300 }}>
                        <Table stickyHeader aria-label="simple table">
                            <TableHead>
                                <TableRow sx={styles?.headerRowStyle}>
                                    <TableCell
                                        sx={{
                                            ...styles?.cellStyle,
                                            textAlign: "left",
                                            backgroundColor: "#ECECEC",
                                        }}
                                    >
                                        Project Name
                                    </TableCell>
                                    <TableCell
                                        sx={{
                                            ...styles?.cellStyle,
                                            textAlign: "left",
                                            backgroundColor: "#ECECEC",
                                        }}
                                    >
                                        Project Contact
                                    </TableCell>
                                    <TableCell
                                        sx={{
                                            ...styles?.cellStyle,
                                            textAlign: "left",
                                            backgroundColor: "#ECECEC",
                                        }}
                                    >
                                        R&D Value
                                    </TableCell>
                                    <TableCell
                                        sx={{
                                            ...styles?.cellStyle,
                                            textAlign: "left",
                                            backgroundColor: "#ECECEC",
                                        }}
                                    >
                                        Weight
                                    </TableCell>
                                    <TableCell
                                        sx={{
                                            ...styles?.cellStyle,
                                            textAlign: "left",
                                            backgroundColor: "#ECECEC",
                                        }}
                                    >
                                        Project Value
                                    </TableCell>
                                    <TableCell
                                        sx={{
                                            ...styles?.cellStyle,
                                            textAlign: "left",
                                            backgroundColor: "#ECECEC",
                                        }}>
                                        Action
                                    </TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {filteredProject
                                    ?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    ?.map((row, rowIndex) => {
                                        return (
                                            <TableRow
                                                hover
                                                tabIndex={-1}
                                                key={row.id}
                                                sx={{ cursor: "pointer", backgroundColor: (row?.caseFlag ? "#F4C4AE" : "") }}
                                            >
                                                <ProjectTableCell id={row?.projectId} name={`${row?.projectName}`} />
                                                {(row?.FirstName + row?.LastName && row?.contactId)?
                                                    <ContactTableCell id={row?.contactId} name={`${row?.FirstName + " " + row?.LastName}`} />
                                                    :
                                                    <TableCell sx={{...styles?.cellStyle, color:"#FD5707"}}>
                                                        Add Project Manager
                                                    </TableCell>
                                                }
                                                <TableCell sx={styles?.cellStyle}>
                                                    {row?.RnDExpenseCumulative || ""}
                                                </TableCell>
                                                <TableCell sx={styles?.cellStyle}>
                                                    {(row?.RnDExpensePercentage || "") + "%"}
                                                </TableCell>
                                                <TableCell sx={styles?.cellStyle}>
                                                    {row?.TotalExpense || ""}
                                                </TableCell>
                                                <TableCell sx={styles?.cellStyle}>
                                                    <MoreVertIcon
                                                        sx={{ color: '#9F9F9F', cursor: 'pointer', transform: selectedIndex !== rowIndex ? 'none' : 'rotate(90deg)' }}
                                                        onClick={(event) => handleSubmenuClick(event, rowIndex)}
                                                    />
                                                    <Menu
                                                        anchorEl={anchorEl}
                                                        open={Boolean(anchorEl) && selectedIndex === rowIndex}
                                                        onClose={handleAnchorClose}
                                                    >
                                                        <MenuItem onClick={handleAnchorClose}>Go To Survey</MenuItem>
                                                        <MenuItem onClick={() => handleRemoveProject(row?.projectId)}>
                                                            Remove Project
                                                        </MenuItem>
                                                        <MenuItem onClick={() =>
                                                            handleFlagProject(row?.projectId, row?.caseFlag)
                                                        }>
                                                            {row?.caseFlag ? "Remove Flag" : "Flag Project"}
                                                        </MenuItem>
                                                    </Menu>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                            </TableBody>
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
                        {filteredProject.length === 0 && (
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    marginTop: "50px",
                                    minHeight: "380px",
                                }}
                            >
                                No projects found
                            </div>
                        )}
                    </TableContainer>
                    <TablePagination
                        rowsPerPageOptions={[5, 10, 25]}
                        component="div"
                        count={filteredProject.length}
                        rowsPerPage={rowsPerPage}
                        page={page}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                    />
                </Box>
                <Toaster />
            </Paper>
        </>
    );
};

export default CaseProjectsTab;
