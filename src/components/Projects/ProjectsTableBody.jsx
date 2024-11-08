import {
  TableBody, TableCell, TableRow, TextField, IconButton, Menu, MenuItem, Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Box,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import CompanyTableCell from "../Common/CompanyTableCell";
import ProjectTableCell from "../Common/ProjectTableCell";
import { formatFyscalYear } from "../../utils/helper/FormatFiscalYear";
import EditIcon from "@mui/icons-material/Edit";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { BaseURL } from "../../constants/Baseurl";
import { Authorization_header, token_obj } from "../../utils/helper/Constant";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Link } from "react-router-dom";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  borderTop: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 0.25, // Reduced padding
  lineHeight: "-8.2", // Smaller line height
  paddingTop: "1px"
};

const currencyCellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  borderTop: "1px solid #ddd",
  textAlign: "right",
  fontSize: "13px",
  py: 0.25, // Reduced padding
  lineHeight: "-10.2", // Smaller line height
  color: "#FD5707",
  paddingTop: "1px"
}

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

const ProjectsTableBody = ({ data, fetchProjects }) => {
  function formatCurrency(amount, locale, currency) {
    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    });
    let formattedAmount = formatter.format(amount);
    formattedAmount = formattedAmount.replace(/[a-zA-Z]/g, '').trim();

    return formattedAmount;
  };

  const [dataGatheringOptions, setDataGatheringOptions] = useState([]);
  const [projectStatusOptions, setProjectStatusOptions] = useState([]);
  const [timesheetStatusOptions, setTimesheetStatusOptions] = useState([]);
  const [fteSalaryStatusOptions, setFTESalaryStatusOptions] = useState([]);
  const [subconSalaryStatusOptions, setSubconSalaryStatusOptions] = useState([]);
  const [technicalInterviewStatusOptions, setTechnicalInterviewStatusOptions] = useState([]);
  const [technicalSummaryStatusOptions, setTechnicalSummaryStatusOptions] = useState([]);
  const [financialSummaryStatusOptions, setFinancialSummaryStatusOptions] = useState([]);
  const [claimsFormStatusOptions, setClaimsFormStatusOptions] = useState([]);
  const [finalReviewStatusOptions, setFinalReviewStatusOptions] = useState([]);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  const [selectedColumnName, setSelectedColumnName] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [editMode, setEditMode] = useState([]);
  const [dataGatherAnchors, setDataGatherAnchors] = useState({});
  const [projectStatusAnchors, setProjectStatusAnchors] = useState({});
  const [timesheetStatusAnchors, setTimesheetStatusAnchors] = useState({});
  const [fteSalaryStatusAnchors, setFTESalaryStatusAnchors] = useState({});
  const [subconSalaryStatusAnchors, setSubconSalaryStatusAnchors] = useState({});
  const [techinterviewStatusAnchors, setTechInterviewStatusAnchors] = useState({});
  const [techSummaryStatusAnchors, setTechSummaryStatusAnchors] = useState({});
  const [financialSummaryStatusAnchors, setFinancialSummaryStatusAnchors] = useState({});
  const [ClaimsFormStatusAnchors, setClaimsFormStatusAnchors] = useState({});
  const [finalReviewStatusAnchors, setFinalReviewStatusAnchors] = useState({});
  const [changesToConfirm, setChangesToConfirm] = useState({});
  const [editFields, setEditFields] = useState({});
  const [showSaveCancelButtons, setShowSaveCancelButtons] = useState(false);
  const [editedValues, setEditedValues] = useState({});

  useEffect(() => {
    setEditedValues({});
  }, [data]);

  const handleEditClick = (rowIndex, columnName, initialValue, projectId) => {
    setEditMode((prev) => [
      ...prev.filter(item => !(item.rowIndex === rowIndex && item.columnName === columnName)),
      { rowIndex, columnName, initialValue }
    ]);
    setEditedValues(prev => ({
      ...prev,
      [`${rowIndex}-${columnName}`]: initialValue
    }));

    setShowSaveCancelButtons(true);
  };


  const handleChange = (event, rowIndex, columnName) => {
    setEditedValues(prev => ({
      ...prev,
      [`${rowIndex}-${columnName}`]: event.target.value
    }));
  };

  const handleKeyDown = async (e, rowIndex, columnName, projectId) => {
    if (e.key === "Enter") {

      console.log("before enter", editFields);


      const currentValue = editedValues[`${rowIndex}-${columnName}`];

      projectId = projectId.toString();
      if (`"${projectId}"` in editFields) {
        console.log("inside if");

        editFields[`"${projectId}"`][columnName] = currentValue;
      } else {
        console.log("inside else");

        editFields[`"${projectId}"`] = {};
        editFields[`"${projectId}"`][columnName] = currentValue;
      }
      console.log("after enter", editFields);
      const newField = {
        projectId: projectId,
        [columnName]: currentValue,
      };
      setEditFields((prev) => {
        return {
          ...prev,
          // ...newField,
        };
      });
      e.preventDefault();
      if (["s_fte_cost", "s_subcon_cost", "s_total_project_cost", "s_fte_qre_cost", "s_subcon_qre_cost", "s_qre_cost", "s_rd_credits", "s_total_hours"].includes(columnName)) {
        setSelectedMenuItem(currentValue);
        setSelectedColumnName(columnName);
        setSelectedProjectId(projectId);
      } else {
        await handleSave(projectId);
        fetchProjects();
        setEditMode(prev => prev.filter(item => !(item.rowIndex === rowIndex && item.columnName === columnName)));
      }
      setShowSaveCancelButtons(true);
    }
  };


  useEffect(() => {
    const fetchData = async () => {
      const response = {
        success: true,
        "message": "Projects field options fetched successfully.",
        "data": {
          "s_claims_form_status": ["Not generated", "Review in-progress", "Review complete", "Not Applicable", "To be determined"],
          "s_data_gathering": ["Complete", "Not Complete", "Not Applicable"],
          "s_final_review_status": ["Not started", "In-Progress", "Complete", "Not Applicable", "To be determined"],
          "s_financial_summary_status": ["Not generated", "Review in-progress", "Review complete", "Not Applicable", "To be determined"],
          "s_fte_cost_status": ["Not received", "Received", "Review Complete", "Not Applicable", "To be Reviewed"],
          "s_project_status": ["Received", "SPOC pending", "Not qualified-Low Cost", "Not qualified-Duplicate", "Not qualified-Merged", "Not qualified-Ineligible", "Not qualified-Insufficient Data", "Loaded to system",
            "Survey - In Progress", "Not qualified-Survey Response", "Not qualified-Technical Deep Dive", "Technical Deep Dive - In Progress", "Documentation - In Progress", "Review - In Progress", "Complete", "HVT-Re-Engage SPOC", "LVT-Re-Engage SPOC Optional", "Base Data Pending"],
          "s_subcon_cost_status": ["Not received", "Received", "Review Complete", "Not Applicable", "To be Reviewed"],
          "s_technical_interview_status": ["To be Scheduled", "Scheduled", "Completed", "Not Applicable", "To be determined"],
          "s_technical_summary_status": ["Not generated", "Review in-progress", "Review complete", "Not Applicable", "To be determined"],
          "s_timesheet_status": ["Not received", "Received", "Review complete", "Not Applicable", "To be Reviewed"]
        }
      }
      if (response?.success) {
        setClaimsFormStatusOptions(response?.data?.s_claims_form_status);
        setFinalReviewStatusOptions(response?.data?.s_final_review_status);
        setFinancialSummaryStatusOptions(response?.data?.s_financial_summary_status);
        setTechnicalSummaryStatusOptions(response?.data?.s_technical_summary_status);
        setDataGatheringOptions(response?.data?.s_data_gathering);
        setProjectStatusOptions(response?.data?.s_project_status);
        setTimesheetStatusOptions(response?.data?.s_timesheet_status);
        setFTESalaryStatusOptions(response?.data?.s_fte_cost_status);
        setSubconSalaryStatusOptions(response?.data?.s_subcon_cost_status);
        setTechnicalInterviewStatusOptions(response?.data?.s_technical_interview_status);
      }
    };
    fetchData();
  }, []);

  const handleMenuItemClick = (value, columnName, projectId) => {
    handleMenuClose(projectId);
    setSelectedMenuItem(value);
    setSelectedColumnName(columnName);
    setSelectedProjectId(projectId);
    setConfirmDialogOpen(true);
    setShowSaveCancelButtons(true);
  };
  const handleStatusClick = (event, projectId, setter) => {
    setter((prev) => ({
      ...prev,
      [projectId]: event.currentTarget,
    }));
  };

  const handleMenuClose = (projectId) => {
    const setters = [
      setDataGatherAnchors,
      setProjectStatusAnchors,
      setTimesheetStatusAnchors,
      setFTESalaryStatusAnchors,
      setSubconSalaryStatusAnchors,
      setTechInterviewStatusAnchors,
      setTechSummaryStatusAnchors,
      setFinancialSummaryStatusAnchors,
      setClaimsFormStatusAnchors,
      setFinalReviewStatusAnchors,
    ];

    setters.forEach((setter) => {
      setter((prev) => ({
        ...prev,
        [projectId]: null,
      }));
    });
  };


  const handleConfirm = async () => {
    await handleMenuItemSelect(selectedMenuItem, selectedColumnName, selectedProjectId);
    setConfirmDialogOpen(false);
    fetchProjects();
  };

  const handleMenuItemSelect = async (value, columnName, projectId) => {
    try {
      console.log("pppp", value);

      const queryParams = new URLSearchParams();
      queryParams.append(columnName, value);

      const tokens = localStorage.getItem('tokens');
      const token_obj = JSON.parse(tokens);

      const queryString = queryParams.toString();
      const response = await axios.put(`${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/${projectId}/edit-project${queryString ? `?${queryString}` : ""}`, {
      }, {
        headers: { 'Authorization': `Bearer ${token_obj?.accessToken}` },
      });

      if (response?.data?.success) {
      } else {
        console.error("API call unsuccessful:", response?.data);
      }
    } catch (error) {
      console.error('Error updating data:', error);
    } finally {
      handleMenuClose(projectId);
    }
  };

  const handleSave = async () => {
    const apiUrl = `${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/0/edit-project`;
    const data = {
      editFields: editFields
    };

    try {
      console.log("editFields:", editFields);
      console.log("Payload data:", data);

      const response = await axios.post(apiUrl, JSON.stringify(data), {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token_obj.accessToken}`
        }
      });

      if (response?.data?.success) {
        fetchProjects();
      } else {
        console.error("API call unsuccessful:", response?.data);
      }

      setEditFields({});
      setShowSaveCancelButtons(false);
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };




  const handleCancel = () => {
    fetchProjects();
    setEditFields([]);
    setEditedValues({});
    setShowSaveCancelButtons(false);
  };

  return (
    <>
      <TableBody>
        {/* <Box sx={{ display: 'flex', gap: 2, ml: 30 }}>
          {showSaveCancelButtons && (
            <>
              <Button variant="contained" color="primary"
                onClick={handleSave}>
                Save
              </Button>
              <Button variant="outlined" color="secondary" onClick={handleCancel}>
                Cancel
              </Button>
            </>
          )}
        </Box> */}
        {data?.map((row, rowIndex) => (
          < TableRow key={rowIndex} >
            <ProjectTableCell id={row?.projectId} name={row?.projectCode} />
            <ProjectTableCell id={row?.projectId} name={row?.projectName} />
            <CompanyTableCell id={row?.companyId} name={row?.companyName} />
            <TableCell sx={{ ...cellStyle, textAlign: "center" }}>{row?.fiscalYear ? formatFyscalYear(row?.fiscalYear) : ""}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707", textAlign: "left" }}>{row?.spocName || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>{row?.spocEmail || ""}</TableCell>
            {/* <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.s_project_status || ""}
              {row.projectId && (
                <IconButton onClick={(event) => handleStatusClick(event, row.projectId, setProjectStatusAnchors)}>
                  <ArrowDropDownIcon sx={{ color: "rgba(64, 64, 64, 0.4)" }} />
                </IconButton>
              )}
              <Menu
                anchorEl={projectStatusAnchors[row.projectId]}
                open={Boolean(projectStatusAnchors[row.projectId])}
                onClose={() => handleMenuClose(row.projectId)}
              >
                {projectStatusOptions.map((option) => (
                  <MenuItem
                    key={option}
                    onClick={() => handleMenuItemClick(option, "s_project_status", row.projectId)}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </TableCell> */}
            <TableCell
              sx={{
                ...cellStyle,
                textAlign: "right",
                position: 'relative',
                cursor: "pointer",
                '&:hover .edit-icon': {
                  opacity: 1,
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_fte_cost") ? (
                  <TextField
                    value={editedValues[`${rowIndex}-s_fte_cost`] || ""}
                    onChange={(event) => handleChange(event, rowIndex, "s_fte_cost", row.projectId)}
                    onKeyDown={(e) => handleKeyDown(e, rowIndex, "s_fte_cost", row.projectId)}
                    variant="standard"
                    autoFocus
                    sx={{ flexGrow: 1 }}
                  />
                ) : (
                  <span>{row?.s_fte_cost ? formatCurrency(row?.s_fte_cost, "en-US", row?.currency || "USD") : ""}</span>
                )}
                {row.projectId && !editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_fte_cost") && (
                  <IconButton
                    onClick={() => handleEditClick(rowIndex, "s_fte_cost", row.s_fte_cost, row.projectId)}
                    size="small"
                    sx={{
                      height: 15, color: "rgba(64, 64, 64, 0.4)", opacity: 0, transition: "opacity 0.2s", position: "absolute",
                      right: 0,
                      ':hover': { opacity: 1 },
                    }}
                    className="edit-icon"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            </TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                textAlign: "right",
                position: 'relative',
                '&:hover .edit-icon': {
                  opacity: 1,
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_subcon_cost") ? (
                  <TextField
                    value={editedValues[`${rowIndex}-s_subcon_cost`] || ""}
                    onChange={(event) => handleChange(event, rowIndex, "s_subcon_cost", row.projectId)}
                    onKeyDown={(e) => handleKeyDown(e, rowIndex, "s_subcon_cost", row.projectId)}
                    variant="standard"
                    autoFocus
                    sx={{ flexGrow: 1 }}
                  />
                ) : (
                  <span>{row?.s_subcon_cost ? formatCurrency(row?.s_subcon_cost, "en-US", row?.currency || "USD") : ""}</span>
                )}
                {row.projectId && !editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_subcon_cost") && (
                  <IconButton
                    onClick={() => handleEditClick(rowIndex, "s_subcon_cost", row.s_subcon_cost, row.projectId)}
                    size="small"
                    sx={{
                      height: 15, color: "rgba(64, 64, 64, 0.4)", opacity: 0, transition: "opacity 0.2s", position: "absolute",
                      right: 0,
                      ':hover': { opacity: 1 },
                    }}
                    className="edit-icon"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            </TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                textAlign: "right",
                position: 'relative',
                '&:hover .edit-icon': {
                  opacity: 1,
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_total_project_cost") ? (
                  <TextField
                    value={editedValues[`${rowIndex}-s_total_project_cost`] || ""}
                    onChange={(event) => handleChange(event, rowIndex, "s_total_project_cost", row.projectId)}
                    onKeyDown={(e) => handleKeyDown(e, rowIndex, "s_total_project_cost", row.projectId)}
                    variant="standard"
                    autoFocus
                    sx={{ flexGrow: 1 }}
                  />
                ) : (
                  <span>{row?.s_total_project_cost ? formatCurrency(row?.s_total_project_cost, "en-US", row?.currency || "USD") : ""}</span>
                )}
                {row.projectId && !editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_total_project_cost") && (
                  <IconButton
                    onClick={() => handleEditClick(rowIndex, "s_total_project_cost", row.s_total_project_cost, row.projectId)}
                    size="small"
                    sx={{
                      height: 15, color: "rgba(64, 64, 64, 0.4)", opacity: 0, transition: "opacity 0.2s", position: "absolute",
                      right: 0,
                      ':hover': { opacity: 1 },
                    }}
                    className="edit-icon"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            </TableCell>
            {/* <TableCell
              sx={{
                ...cellStyle,
                textAlign: "right",
                position: 'relative',
                '&:hover .edit-icon': {
                  opacity: 1,
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_fte_hours") ? (
                  <TextField
                    value={editedValues[`${rowIndex}-s_fte_hours`] || ""}
                    onChange={(event) => handleChange(event, rowIndex, "s_fte_hours", row.projectId)}
                    onKeyDown={(e) => handleKeyDown(e, rowIndex, "s_fte_hours", row.projectId)}
                    variant="standard"
                    autoFocus
                    sx={{ flexGrow: 1 }}
                  />
                ) : (
                  <span>{row?.s_fte_hours ? formatCurrency(row?.s_fte_hours, "en-US", row?.currency || "USD") : ""}</span>
                )}
                {row.projectId && !editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_fte_hours") && (
                  <IconButton
                    onClick={() => handleEditClick(rowIndex, "s_fte_hours", row.s_fte_hours, row.projectId)}
                    size="small"
                    sx={{
                      height: 15, color: "rgba(64, 64, 64, 0.4)", opacity: 0, transition: "opacity 0.2s", position: "absolute",
                      right: 0,
                      ':hover': { opacity: 1 },
                    }}
                    className="edit-icon"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            </TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                textAlign: "right",
                position: 'relative',
                '&:hover .edit-icon': {
                  opacity: 1,
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_subcon_hours") ? (
                  <TextField
                    value={editedValues[`${rowIndex}-s_subcon_hours`] || ""}
                    onChange={(event) => handleChange(event, rowIndex, "s_subcon_hours", row.projectId)}
                    onKeyDown={(e) => handleKeyDown(e, rowIndex, "s_subcon_hours", row.projectId)}
                    variant="standard"
                    autoFocus
                    sx={{ flexGrow: 1 }}
                  />
                ) : (
                  <span>{row?.s_subcon_hours ? formatCurrency(row?.s_subcon_hours, "en-US", row?.currency || "USD") : ""}</span>
                )}
                {row.projectId && !editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_subcon_hours") && (
                  <IconButton
                    onClick={() => handleEditClick(rowIndex, "s_subcon_hours", row.s_subcon_hours, row.projectId)}
                    size="small"
                    sx={{
                      height: 15, color: "rgba(64, 64, 64, 0.4)", opacity: 0, transition: "opacity 0.2s", position: "absolute",
                      right: 0,
                      ':hover': { opacity: 1 },
                    }}
                    className="edit-icon"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            </TableCell> */}
            <TableCell
              sx={{
                ...cellStyle,
                textAlign: "right",
                position: 'relative',
                '&:hover .edit-icon': {
                  opacity: 1,
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_total_hours") ? (
                  <TextField
                    value={editedValues[`${rowIndex}-s_total_hours`] || ""}
                    onChange={(event) => handleChange(event, rowIndex, "s_total_hours", row.projectId)}
                    onKeyDown={(e) => handleKeyDown(e, rowIndex, "s_total_hours", row.projectId)}
                    variant="standard"
                    autoFocus
                    sx={{ flexGrow: 1 }}
                  />
                ) : (
                  <span>{row?.s_total_hours ? formatCurrency(row?.s_total_hours, "en-US", row?.currency || "USD") : ""}</span>
                )}
                {row.projectId && !editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_total_hours") && (
                  <IconButton
                    onClick={() => handleEditClick(rowIndex, "s_total_hours", row.s_total_hours, row.projectId)}
                    size="small"
                    sx={{
                      height: 15, color: "rgba(64, 64, 64, 0.4)", opacity: 0, transition: "opacity 0.2s", position: "absolute",
                      right: 0,
                      ':hover': { opacity: 1 },
                    }}
                    className="edit-icon"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            </TableCell>
            <TableCell sx={{ ...currencyCellStyle, textAlign: "center" }}>
              {row?.s_rd_potential !== null & row?.s_rd_potential !== undefined
                ? parseFloat(row?.s_rd_potential).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell>
            {/* <TableCell sx={currencyCellStyle}>
              {row?.s_rd_adjustment !== null & row?.s_rd_adjustment !== undefined
                ? parseFloat(row?.s_rd_adjustment).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_rd_final !== null & row?.s_rd_final !== undefined
                ? parseFloat(row?.s_rd_final).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell> */}
            <TableCell
              sx={{
                ...cellStyle,
                textAlign: "right",
                position: 'relative',
                '&:hover .edit-icon': {
                  opacity: 1,
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_fte_qre_cost") ? (
                  <TextField
                    value={editedValues[`${rowIndex}-s_fte_qre_cost`] || ""}
                    onChange={(event) => handleChange(event, rowIndex, "s_fte_qre_cost", row.projectId)}
                    onKeyDown={(e) => handleKeyDown(e, rowIndex, "s_fte_qre_cost", row.projectId)}
                    variant="standard"
                    autoFocus
                    sx={{ flexGrow: 1 }}
                  />
                ) : (
                  <span>{row?.s_fte_qre_cost ? formatCurrency(row?.s_fte_qre_cost, "en-US", row?.currency || "USD") : ""}</span>
                )}
                {row.projectId && !editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_fte_qre_cost") && (
                  <IconButton
                    onClick={() => handleEditClick(rowIndex, "s_fte_qre_cost", row.s_fte_qre_cost, row.projectId)}
                    size="small"
                    sx={{
                      height: 15, color: "rgba(64, 64, 64, 0.4)", opacity: 0, transition: "opacity 0.2s", position: "absolute",
                      right: 0,
                      ':hover': { opacity: 1 },
                    }}
                    className="edit-icon"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            </TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                textAlign: "right",
                position: 'relative',
                '&:hover .edit-icon': {
                  opacity: 1,
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_subcon_qre_cost") ? (
                  <TextField
                    value={editedValues[`${rowIndex}-s_subcon_qre_cost`] || ""}
                    onChange={(event) => handleChange(event, rowIndex, "s_subcon_qre_cost", row.projectId)}
                    onKeyDown={(e) => handleKeyDown(e, rowIndex, "s_subcon_qre_cost", row.projectId)}
                    variant="standard"
                    autoFocus
                    sx={{ flexGrow: 1 }}
                  />
                ) : (
                  <span>{row?.s_subcon_qre_cost ? formatCurrency(row?.s_subcon_qre_cost, "en-US", row?.currency || "USD") : ""}</span>
                )}
                {row.projectId && !editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_subcon_qre_cost") && (
                  <IconButton
                    onClick={() => handleEditClick(rowIndex, "s_subcon_qre_cost", row.s_subcon_qre_cost, row.projectId)}
                    size="small"
                    sx={{
                      height: 15, color: "rgba(64, 64, 64, 0.4)", opacity: 0, transition: "opacity 0.2s", position: "absolute",
                      right: 0,
                      ':hover': { opacity: 1 },
                    }}
                    className="edit-icon"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            </TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                textAlign: "right",
                position: 'relative',
                '&:hover .edit-icon': {
                  opacity: 1,
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_qre_cost") ? (
                  <TextField
                    value={editedValues[`${rowIndex}-s_qre_cost`] || ""}
                    onChange={(event) => handleChange(event, rowIndex, "s_qre_cost", row.projectId)}
                    onKeyDown={(e) => handleKeyDown(e, rowIndex, "s_qre_cost", row.projectId)}
                    variant="standard"
                    autoFocus
                    sx={{ flexGrow: 1 }}
                  />
                ) : (
                  <span>{row?.s_qre_cost ? formatCurrency(row?.s_qre_cost, "en-US", row?.currency || "USD") : ""}</span>
                )}
                {row.projectId && !editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_qre_cost") && (
                  <IconButton
                    onClick={() => handleEditClick(rowIndex, "s_qre_cost", row.s_qre_cost, row.projectId)}
                    size="small"
                    sx={{
                      height: 15, color: "rgba(64, 64, 64, 0.4)", opacity: 0, transition: "opacity 0.2s", position: "absolute",
                      right: 0,
                      ':hover': { opacity: 1 },
                    }}
                    className="edit-icon"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            </TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                textAlign: "right",
                position: 'relative',
                '&:hover .edit-icon': {
                  opacity: 1,
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_rd_credits") ? (
                  <TextField
                    value={editedValues[`${rowIndex}-s_rd_credits`] || ""}
                    onChange={(event) => handleChange(event, rowIndex, "s_rd_credits", row.projectId)}
                    onKeyDown={(e) => handleKeyDown(e, rowIndex, "s_rd_credits", row.projectId)}
                    variant="standard"
                    autoFocus
                    sx={{ flexGrow: 1 }}
                  />
                ) : (
                  <span>{row?.s_rd_credits ? formatCurrency(row?.s_rd_credits, "en-US", row?.currency || "USD") : ""}</span>
                )}
                {row.projectId && !editMode.some(item => item.rowIndex === rowIndex && item.columnName === "s_rd_credits") && (
                  <IconButton
                    onClick={() => handleEditClick(rowIndex, "s_rd_credits", row.s_rd_credits, row.projectId)}
                    size="small"
                    sx={{
                      height: 15, color: "rgba(64, 64, 64, 0.4)", opacity: 0, transition: "opacity 0.2s", position: "absolute",
                      right: 0,
                      ':hover': { opacity: 1 },
                    }}
                    className="edit-icon"
                  >
                    <EditIcon fontSize="small" />
                  </IconButton>
                )}
              </div>
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.s_data_gathering || ""}
              {row.projectId && (
                <IconButton onClick={(event) => handleStatusClick(event, row.projectId, setDataGatherAnchors)}>
                  <ArrowDropDownIcon sx={{ color: "rgba(64, 64, 64, 0.4)" }} />
                </IconButton>
              )}
              <Menu
                anchorEl={dataGatherAnchors[row.projectId]}
                open={Boolean(dataGatherAnchors[row.projectId])}
                onClose={() => handleMenuClose(row.projectId)}
              >
                {dataGatheringOptions.map((option) => (
                  <MenuItem
                    key={option}
                    onClick={() => handleMenuItemClick(option, "s_data_gathering", row.projectId)}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left", position: "relative", }}>{row?.s_pending_data}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.s_timesheeet_status || ""}
              {row.projectId && (
                <IconButton onClick={(event) => handleStatusClick(event, row.projectId, setTimesheetStatusAnchors)}>
                  <ArrowDropDownIcon sx={{ color: "rgba(64, 64, 64, 0.4)" }} />
                </IconButton>
              )}
              <Menu
                anchorEl={timesheetStatusAnchors[row.projectId]}
                open={Boolean(timesheetStatusAnchors[row.projectId])}
                onClose={() => handleMenuClose(row.projectId)}
              >
                {timesheetStatusOptions.map((option) => (
                  <MenuItem
                    key={option}
                    onClick={() => handleMenuItemClick(option, "s_timesheeet_status", row.projectId)}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.s_fte_cost_status || ""}
              {row.projectId && (
                <IconButton onClick={(event) => handleStatusClick(event, row.projectId, setFTESalaryStatusAnchors)}>
                  <ArrowDropDownIcon sx={{ color: "rgba(64, 64, 64, 0.4)" }} />
                </IconButton>
              )}
              <Menu
                anchorEl={fteSalaryStatusAnchors[row.projectId]}
                open={Boolean(fteSalaryStatusAnchors[row.projectId])}
                onClose={() => handleMenuClose(row.projectId)}
              >
                {fteSalaryStatusOptions.map((option) => (
                  <MenuItem
                    key={option}
                    onClick={() => handleMenuItemClick(option, "s_fte_cost_status", row.projectId)}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.s_subcon_cost_status || ""}
              {row.projectId && (
                <IconButton onClick={(event) => handleStatusClick(event, row.projectId, setSubconSalaryStatusAnchors)}>
                  <ArrowDropDownIcon sx={{ color: "rgba(64, 64, 64, 0.4)" }} />
                </IconButton>
              )}
              <Menu
                anchorEl={subconSalaryStatusAnchors[row.projectId]}
                open={Boolean(subconSalaryStatusAnchors[row.projectId])}
                onClose={() => handleMenuClose(row.projectId)}
              >
                {subconSalaryStatusOptions.map((option) => (
                  <MenuItem
                    key={option}
                    onClick={() => handleMenuItemClick(option, "s_subcon_cost_status", row.projectId)}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707", textAlign: "right" }}>
              <Link>
                {row?.surveyStatus
                  ? row?.surveyStatus
                    .toLowerCase()
                    .replace(/(^\w|[^a-zA-Z0-9]+(\w))/g, (match, p1, chr) => ' ' + p1.toUpperCase())
                    .trim()
                  : ""}
              </Link>
            </TableCell>
            <TableCell sx={currencyCellStyle}>{row?.surveySentDate}</TableCell>
            <TableCell sx={currencyCellStyle}>{row?.surveyLastFollowUpStatus}</TableCell>
            <TableCell sx={currencyCellStyle}>{row?.surveyResponseDate}</TableCell>
            <TableCell sx={currencyCellStyle}>{row?.surveyResponse}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.s_technical_interview_status || ""}
              {row.projectId && (
                <IconButton onClick={(event) => handleStatusClick(event, row.projectId, setTechInterviewStatusAnchors)}>
                  <ArrowDropDownIcon sx={{ color: "rgba(64, 64, 64, 0.4)" }} />
                </IconButton>
              )}
              <Menu
                anchorEl={techinterviewStatusAnchors[row.projectId]}
                open={Boolean(techinterviewStatusAnchors[row.projectId])}
                onClose={() => handleMenuClose(row.projectId)}
              >
                {technicalInterviewStatusOptions.map((option) => (
                  <MenuItem
                    key={option}
                    onClick={() => handleMenuItemClick(option, "s_technical_interview_status", row.projectId)}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.s_technical_summary_status || ""}
              {row.projectId && (
                <IconButton onClick={(event) => handleStatusClick(event, row.projectId, setTechSummaryStatusAnchors)}>
                  <ArrowDropDownIcon sx={{ color: "rgba(64, 64, 64, 0.4)" }} />
                </IconButton>
              )}
              <Menu
                anchorEl={techSummaryStatusAnchors[row.projectId]}
                open={Boolean(techSummaryStatusAnchors[row.projectId])}
                onClose={() => handleMenuClose(row.projectId)}
              >
                {technicalSummaryStatusOptions.map((option) => (
                  <MenuItem
                    key={option}
                    onClick={() => handleMenuItemClick(option, "s_technical_summary_status", row.projectId)}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.s_financial_summary_status || ""}
              {row.projectId && (
                <IconButton onClick={(event) => handleStatusClick(event, row.projectId, setFinancialSummaryStatusAnchors)}>
                  <ArrowDropDownIcon sx={{ color: "rgba(64, 64, 64, 0.4)" }} />
                </IconButton>
              )}
              <Menu
                anchorEl={financialSummaryStatusAnchors[row.projectId]}
                open={Boolean(financialSummaryStatusAnchors[row.projectId])}
                onClose={() => handleMenuClose(row.projectId)}
              >
                {financialSummaryStatusOptions.map((option) => (
                  <MenuItem
                    key={option}
                    onClick={() => handleMenuItemClick(option, "s_financial_summary_status", row.projectId)}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.s_claims_form_status || ""}
              {row.projectId && (
                <IconButton onClick={(event) => handleStatusClick(event, row.projectId, setClaimsFormStatusAnchors)}>
                  <ArrowDropDownIcon sx={{ color: "rgba(64, 64, 64, 0.4)" }} />
                </IconButton>
              )}
              <Menu
                anchorEl={ClaimsFormStatusAnchors[row.projectId]}
                open={Boolean(ClaimsFormStatusAnchors[row.projectId])}
                onClose={() => handleMenuClose(row.projectId)}
              >
                {claimsFormStatusOptions.map((option) => (
                  <MenuItem
                    key={option}
                    onClick={() => handleMenuItemClick(option, "s_claims_form_status", row.projectId)}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.s_final_review_status || ""}
              {row.projectId && (
                <IconButton onClick={(event) => handleStatusClick(event, row.projectId, setFinalReviewStatusAnchors)}>
                  <ArrowDropDownIcon sx={{ color: "rgba(64, 64, 64, 0.4)" }} />
                </IconButton>)}
              <Menu
                anchorEl={finalReviewStatusAnchors[row.projectId]}
                open={Boolean(finalReviewStatusAnchors[row.projectId])}
                onClose={() => handleMenuClose(row.projectId)}
              >{finalReviewStatusOptions.map((option) => (
                <MenuItem
                  key={option}
                  onClick={() => handleMenuItemClick(option, "s_final_review_status", row.projectId)}
                >{option}
                </MenuItem>))}
              </Menu>
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left", position: "relative", }}>{row?.s_notes}</TableCell>
            <TableCell sx={currencyCellStyle}>{row?.s_last_updated_timestamp}</TableCell>
            <TableCell sx={currencyCellStyle}>{row?.s_last_updated_by}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left", position: "relative", }}>{row?.projectIdentifier}</TableCell>
          </TableRow >
        ))}
      </TableBody >
      {showSaveCancelButtons && (
        <Box
          sx={{
            position: "fixed",
            bottom: 0,
            marginTop: -4,
            left: 0,
            width: "100%",
            display: "flex",
            gap: 2,
            justifyContent: "center",
            bgcolor: "background.paper",
            py: 1,
            boxShadow: "0 -2px 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          {/* <Button variant="outlined" bgcolor="#9F9F9F" onClick={handleCancel}> */}
          <Button
            variant="contained"
            onClick={handleCancel}
            sx={{ bgcolor: "#9F9F9F", height: "2em", width: "5.5em", "&:hover": { bgcolor: "#9F9F9F" } }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSave}
            sx={{ bgcolor: "#00A398", height: "2em", "&:hover": { bgcolor: "#00A398" } }}
          >
            Save
          </Button>
        </Box>
      )}
      <Dialog open={confirmDialogOpen} onClose={() => setConfirmDialogOpen(false)} >
        <DialogTitle>Confirm Action</DialogTitle>
        <DialogContent sx={{ width: "30em", height: "3.5em" }}>
          <DialogContentText sx={{ fontSize: "13px" }}>
            Are you sure to update as {" "}
            {/* <span style={{ color: "#FD5707" }}>{selectedColumnName}</span> as {" "} */}
            <span style={{ color: "#00A398" }}>{selectedMenuItem}</span>?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialogOpen(false)}
            color="primary"
            variant="contained"
            sx={{ color: "white", backgroundColor: "#9F9F9F", "&:hover": { backgroundColor: "#9F9F9F" }, borderRadius: "20px", mr: 1.5, height: "2.5em", mb: 1, mt: -2 }}>Cancel</Button>
          <Button onClick={handleConfirm}
            color="primary"
            variant="contained"
            sx={{ color: "white", backgroundColor: "#00A398", "&:hover": { backgroundColor: "#00A398" }, borderRadius: "20px", mr: 2, height: "2.5em", mb: 1, mt: -2 }}
            autoFocus>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default ProjectsTableBody;