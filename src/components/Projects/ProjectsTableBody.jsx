import { TableBody, TableCell, TableRow, TextField, IconButton, Menu, MenuItem } from "@mui/material";
import React, { useEffect, useState } from "react";
import CompanyTableCell from "../Common/CompanyTableCell";
import ProjectTableCell from "../Common/ProjectTableCell";
import { formatFyscalYear } from "../../utils/helper/FormatFiscalYear";
import EditIcon from "@mui/icons-material/Edit";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { BaseURL } from "../../constants/Baseurl";
import { Authorization_header } from "../../utils/helper/Constant";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 1,
};

const currencyCellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "right",
  fontSize: "13px",
  py: 0,
  color: "#FD5707",
}

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

const ProjectsTableBody = ({ data, projectId, fetchData }) => {
  console.log("body", projectId);

  function formatCurrency(amount, locale, currency) {
    // Create a new Intl.NumberFormat instance
    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    });

    // Format the amount
    let formattedAmount = formatter.format(amount);

    // Remove only alphabetic characters from the formatted string
    formattedAmount = formattedAmount.replace(/[a-zA-Z]/g, '').trim();

    return formattedAmount;
  };
  const [sDataGatheringAnchorEl, setSDataGatheringAnchorEl] = useState(null);
  const [surveyStatusAnchorEl, setSurveyStatusAnchorEl] = useState(null);
  const [surveyStatus, setSurveyStatus] = useState('');
  const [dataGathering, setDataGathering] = useState('');
  const [editMode, setEditMode] = useState([]);
  const [options, setOptions] = useState([]);
  const [menuAnchors, setMenuAnchors] = useState({});
  const [editedValues, setEditedValues] = useState({
    companyId: null,
    projectName: null,
    projectCode: null,
    projectManagerId: null,
    projectType: null,
    projectPortfolio: null,
    notes: null,
    accountingYear: null,
    startDate: null,
    endDate: null,
    plannedDuration: null,
    actualStartDate: null,
    actualEndDate: null,
    actualDuration: null,
    projectsIndustry: null,
    natureofProject: null,
    EmpBlendedRatePerHour: null,
    successCriteria: null,
    techStack: null,
    projectStatus: null,
    description: null,
    TotalExpense: null,
    s_data_gathering: null,
    surveyStatus: null,
  });

  useEffect(() => {
    setEditedValues({
      companyId: data?.companyId || null,
      projectName: data?.projectName || null,
      projectCode: data?.projectCode || null,
      projectManagerId: data?.projectManagerId || null,
      projectType: data?.projectType || null,
      projectPortfolio: data?.projectPortfolio || null,
      notes: data?.notes || null,
      accountingYear: data?.accountingYear || null,
      startDate: data?.startDate || null,
      endDate: data?.endDate || null,
      plannedDuration: data?.plannedDuration || null,
      actualStartDate: data?.actualStartDate || null,
      actualEndDate: data?.actualEndDate || null,
      actualDuration: data?.actualDuration || null,
      projectsIndustry: data?.projectsIndustry || null,
      natureofProject: data?.natureofProject || null,
      EmpBlendedRatePerHour: data?.EmpBlendedRatePerHour || null,
      successCriteria: data?.successCriteria || null,
      techStack: data?.techStack || null,
      projectStatus: data?.projectStatus || null,
      description: data?.description || null,
      TotalExpense: data?.TotalExpense || null,
      s_data_gathering: data?.s_data_gathering || null,
      surveyStatus: data?.surveyStatus || null,
    });
  }, [data]);

  const handleEditClick = (rowIndex, columnName, initialValue) => {
    setEditMode((prev) => {
      const existingEdit = prev.find(item => item.rowIndex === rowIndex && item.columnName === columnName);
      if (existingEdit) {
        return prev.filter(item => item !== existingEdit);
      }
      return [...prev, { rowIndex, columnName, initialValue }];
    });
    setEditedValues(prev => ({ ...prev, [columnName]: initialValue }));
  };

  const handleChange = (event, columnName) => {
    const { value } = event.target;
    setEditedValues((prev) => ({
      ...prev,
      [columnName]: value,
    }));
  };

  const handleKeyDown = async (e, rowIndex, columnName) => {
    if (e.key === "Enter") {
      e.preventDefault();
      await handleMenuItemSelect(rowIndex, columnName);
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      const response = {
        success: true,
        "message": "Projects field options fetched successfully.",
        "data": {
          "s_claims_form_status": [
            "Not generated",
            "Review in-progress",
            "Review complete",
            "Not Applicable",
            "To be determined"
          ],
          "s_data_gathering": [
            "Complete",
            "Not Complete",
            "Not Applicable"
          ],
          "s_final_review_status": [
            "Not started",
            "In-Progress",
            "Complete",
            "Not Applicable",
            "To be determined"
          ],
          "s_financial_summary_status": [
            "Not generated",
            "Review in-progress",
            "Review complete",
            "Not Applicable",
            "To be determined"
          ],
          "s_fte_cost_status": [
            "Not received",
            "Received",
            "Review Complete",
            "Not Applicable",
            "To be Reviewed"
          ],
          "s_project_status": [
            "Received",
            "SPOC pending",
            "Not qualified-Low Cost",
            "Not qualified-Duplicate",
            "Not qualified-Merged",
            "Not qualified-Ineligible",
            "Not qualified-Insufficient Data",
            "Loaded to system",
            "Survey - In Progress",
            "Not qualified-Survey Response",
            "Not qualified-Technical Deep Dive",
            "Technical Deep Dive - In Progress",
            "Documentation - In Progress",
            "Review - In Progress",
            "Complete",
            "HVT-Re-Engage SPOC",
            "LVT-Re-Engage SPOC Optional",
            "Base Data Pending"
          ],
          "s_subcon_cost_status": [
            "Not received",
            "Received",
            "Review Complete",
            "Not Applicable",
            "To be Reviewed"
          ],
          "s_technical_interview_status": [
            "To be Scheduled",
            "Scheduled",
            "Completed",
            "Not Applicable",
            "To be determined"
          ],
          "s_technical_summary_status": [
            "Not generated",
            "Review in-progress",
            "Review complete",
            "Not Applicable",
            "To be determined"
          ],
          "s_timesheet_status": [
            "Not received",
            "Received",
            "Review complete",
            "Not Applicable",
            "To be Reviewed"
          ]
        }
      }
      if (response?.success) {
        setOptions(response?.data?.s_claims_form_status);
        setOptions(response?.data?.s_data_gathering);
        setOptions(response?.data?.s_final_review_status);
        setOptions(response?.data?.s_financial_summary_status);
        setOptions(response?.data?.s_fte_cost_status);
        setOptions(response?.data?.s_project_status);
        setOptions(response?.data?.s_subcon_cost_status);
        setOptions(response?.data?.s_technical_interview_status);
        setOptions(response?.data?.s_technical_summary_status);
        setOptions(response?.data?.s_timesheet_status);
      }
    };
    fetchData();
  }, []);

  const handleSDataGatheringClick = (event, projectId) => {
    setMenuAnchors((prev) => ({
      ...prev,
      [projectId]: event.currentTarget,
    }));
  };

  const handleSurveyStatusClick = (event) => {
    setSurveyStatusAnchorEl(event.currentTarget);
  };

  const handleMenuClose = (projectId) => {
    setMenuAnchors((prev) => ({
      ...prev,
      [projectId]: null,
    }));
  };


  const handleMenuItemSelect = async (value, columnName, projectId) => {
    try {
      const queryParams = new URLSearchParams();
      queryParams.append(columnName, value);

      const tokens = localStorage.getItem('tokens');
      const token_obj = JSON.parse(tokens);

      const queryString = queryParams.toString();
      const response = await axios.put(`${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/${projectId}/edit-project${queryString ? `?${queryString}` : ""}`, {
      }, {
        headers: { 'Authorization': `Bearer ${token_obj?.accessToken}` },
      });

      if (response.data.success) {
        fetchData();
      } else {
        console.error("API call unsuccessful:", response.data);
      }
    } catch (error) {
      console.error('Error updating data:', error);
    } finally {
      handleMenuClose(projectId);
    }
  };

  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          < TableRow key={rowIndex} >

            <ProjectTableCell id={row?.projectId} name={row?.projectCode} />
            <ProjectTableCell id={row?.projectId} name={row?.projectName} />
            <CompanyTableCell id={row?.companyId} name={row?.companyName} />
            <TableCell sx={{ ...cellStyle, textAlign: "center" }}>
              {row?.fiscalYear ? formatFyscalYear(row?.fiscalYear) : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707", textAlign: "left" }}>
              {row?.spocName || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.spocEmail || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.s_data_gathering || ""}
              <IconButton onClick={(event) => handleSDataGatheringClick(event, row.projectId)}>
                <ArrowDropDownIcon />
              </IconButton>
              <Menu
                anchorEl={menuAnchors[row.projectId]}
                open={Boolean(menuAnchors[row.projectId])}
                onClose={() => handleMenuClose(row.projectId)}
                sx={{
                  boxShadow: 'none',
                  '& .MuiPaper-root': {
                    boxShadow: "0px 3px 6px #0000001F",
                  },
                }}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              >
                {options.map((option, index, arr) => (
                  <MenuItem
                    key={option}
                    onClick={() => handleMenuItemSelect(option, "s_data_gathering", row.projectId)}
                    sx={{
                      borderBottom: index !== arr.length - 1 ? '1px solid #e0e0e0' : 'none',
                      height: "2em",
                      fontSize: "13px",
                      padding: 1,
                    }}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left", position: "relative", }}>
              {row?.s_pending_data}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_project_status}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.surveyStatus}
            </TableCell>
            {/* <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "right" }}>
              {row?.surveyStatus || ""}
              <IconButton onClick={handleSurveyStatusClick}>
                <ArrowDropDownIcon />
              </IconButton>
              <Menu
                anchorEl={surveyStatusAnchorEl}
                open={Boolean(surveyStatusAnchorEl)}
                onClose={handleMenuClose}
                sx={{
                  boxShadow: 'none',
                  '& .MuiPaper-root': {
                    boxShadow: "0px 3px 6px #0000001F",
                  },
                }}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              >
                {["Option A", "Option B", "Option C"].map((option, index, arr) => (
                  <MenuItem key={option} onClick={() => handleMenuItemSelect(option, "surveyStatus")}
                    sx={{
                      borderBottom: index !== arr.length - 1 ? '1px solid #e0e0e0' : 'none',
                      height: "2em",
                      fontSize: "13px",
                      padding: 1,
                    }}
                  >
                    {option}
                  </MenuItem>
                ))}
              </Menu>
            </TableCell> */}
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left", position: "relative", }}>
              {row?.s_fte_cost}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left", position: "relative", }}>
              {row?.s_subcon_cost}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left", position: "relative", }}>
              {row?.s_total_project_cost}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left", position: "relative", }}>
              {row?.s_notes}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_rd_potential !== null & row?.s_rd_potential !== undefined
                ? parseFloat(row?.s_rd_potential).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_fte_qre_cost}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_subcon_qre_cost}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left", position: "relative", }}>
              {editMode?.some(item => item.rowIndex === rowIndex && item.columnName === "s_fte_subcon_qre_cost") ? (
                <TextField
                  value={editedValues["s_fte_subcon_qre_cost"] || ""}
                  onChange={(event) => handleChange(event, "s_fte_subcon_qre_cost")}
                  onKeyDown={(e) => handleKeyDown(e, rowIndex, "s_fte_subcon_qre_cost")}
                  variant="standard"
                  autoFocus
                  sx={{ flexGrow: 1 }}
                />
              ) : (
                <span> {row?.s_fte_subcon_qre_cost ? formatCurrency(row?.s_fte_subcon_qre_cost, "en-US", row?.currency || "USD") : ""}</span>
              )}
              {row?.s_fte_subcon_qre_cost && !editMode?.some(item => item.rowIndex === rowIndex && item.columnName === "TotalExpense") && (
                <IconButton
                  onClick={() => handleEditClick(rowIndex, "s_fte_subcon_qre_cost", row?.s_fte_subcon_qre_cost)}
                  size="small"
                  sx={{
                    position: 'absolute',
                    right: -5,
                    top: '50%',
                    transform: 'translateY(-50%)',
                  }}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              )}
            </TableCell>
            {/* <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.qrePercentage !== null & row?.qrePercentage !== undefined
                ? parseFloat(row?.qrePercentage).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell> */}
            {/* <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.fteCost ? formatCurrency(row?.fteCost, "en-US", row?.currency || "USD") : ""}
            </TableCell> */}
            <TableCell sx={currencyCellStyle}>
              {row?.s_rd_credits}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_timesheeet_status}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.employeeSalaryStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.contractorCostStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.surveyLastFollowUpStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.surveyResponseDate}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_technical_interview_status}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_technical_summary_status}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_final_review_status}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.claimsFormStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_financial_summary_status}
            </TableCell>
            {/* <TableCell sx={currencyCellStyle}>
              {row?.surveyResponse}
            </TableCell> */}
            <TableCell sx={currencyCellStyle}>
              {row?.s_last_updated_timestamp}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_last_updated_by}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.s_total_hours}
            </TableCell>
            {/* <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left", position: "relative", }}>
              {editMode?.some(item => item.rowIndex === rowIndex && item.columnName === "TotalExpense") ? (
                <TextField
                  value={editedValues["TotalExpense"] || ""}
                  onChange={(event) => handleChange(event, "TotalExpense")}
                  onKeyDown={(e) => handleKeyDown(e, rowIndex, "TotalExpense")}
                  variant="standard"
                  autoFocus
                  sx={{ flexGrow: 1 }}
                />
              ) : (
                <span>{row?.TotalExpense}</span>
              )}
              {row?.TotalExpense && !editMode?.some(item => item.rowIndex === rowIndex && item.columnName === "TotalExpense") && (
                <IconButton
                  onClick={() => handleEditClick(rowIndex, "TotalExpense", row?.TotalExpense)}
                  size="small"
                  sx={{
                    position: 'absolute',
                    right: 25,
                    top: '50%',
                    transform: 'translateY(-50%)',
                  }}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              )}
            </TableCell> */}
            {/* <TableCell sx={currencyCellStyle}>
              {row?.surveyStatus
                ? row.surveyStatus
                  .toLowerCase()
                  .split(' ')
                  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(' ')
                : ''}
            </TableCell> */}
            {/* <TableCell sx={currencyCellStyle}>
              {row?.surveyStatus
                ? row.surveyStatus
                  .toLowerCase()
                  .split(' ')
                  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(' ')
                : ''}
              {row?.surveyStatus && (
                <>
                  <IconButton onClick={handleClick}>
                    <ArrowDropDownIcon />
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleClose}
                    sx={{
                      boxShadow: 'none',
                      '& .MuiPaper-root': {
                        boxShadow: "0px 3px 6px #0000001F",
                        ml: 6.5,
                      },
                    }}
                    anchorOrigin={{
                      vertical: 'bottom',
                      horizontal: 'left',
                    }}
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'right',
                    }}
                  >
                    {['adfeweeerert', 'b', 'c'].map((option, index, arr) => (
                      <MenuItem key={option} onClick={() => handleSelect(option)}
                        sx={{
                          borderBottom: index !== arr.length - 1 ? '1px solid #e0e0e0' : 'none',
                          height: "2em",
                          width: "6rem",
                          fontSize: "13px",
                          padding: 1
                        }}
                      >
                        {option}
                      </MenuItem>
                    ))}
                  </Menu>
                </>
              )}
            </TableCell> */}
          </TableRow >
        ))}
      </TableBody >
    </>
  );
}

export default ProjectsTableBody;
