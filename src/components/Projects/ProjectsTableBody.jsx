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
  py: 1,
  color: "#FD5707",
}

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

const ProjectsTableBody = ({ data, companyId, fetchData, row }) => {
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
  const [anchorEl, setAnchorEl] = useState(null);
  const [surveyStatus, setSurveyStatus] = useState('');
  const [editMode, setEditMode] = useState([]);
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
      await saveEdit(rowIndex, columnName);
    }
  };

  const saveEdit = async (rowIndex, columnName) => {
    const editedValue = editedValues[columnName];

    if (!editedValue) return;

    const url = `${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/edit-project`;

    try {
      const tokens = localStorage.getItem('tokens');
      const token_obj = JSON.parse(tokens);
      const response = await axios.post(url, {
        rowIndex,
        columnName,
        editedValue,
      }, {
        headers: {
          'Authorization': `Bearer ${token_obj?.accessToken}`
        }
      });

      console.log("API response:", response.data);

      if (response.data.success) {
        fetchData();
      } else {
        console.error("API call unsuccessful:", response.data);
      }
    } catch (error) {
      console.error("Error updating data:", error);
    } finally {
      setEditMode(prev => prev.filter(item => !(item.rowIndex === rowIndex && item.columnName === columnName)));
    }
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = async (value) => {
    setSurveyStatus(value);
    handleClose();

    const url = `${BaseURL}/api/v1/projects/${localStorage.getItem("userid")}/select-status`;

    try {
      const tokens = localStorage.getItem('tokens');
      const token_obj = JSON.parse(tokens);
      const response = await axios.post(url, {
        selectedValue: value
      }, {
        headers: {
          'Authorization': `Bearer ${token_obj?.accessToken}`
        }
      });
      if (response.data.success) {
        fetchData();
      } else {
        console.error("API call unsuccessful:", response.data);
      }
    } catch (error) {
      console.error('Error hitting the API:', error);
    }
  };
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>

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
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left", position: "relative", }}>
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
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.rndExpense !== null & row?.rndExpense !== undefined ? formatCurrency(row?.rndExpense, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.rndPotential !== null & row?.rndPotential !== undefined
                ? parseFloat(row?.rndPotential).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell>
            {/* <TableCell sx={currencyCellStyle}>
              {row?.surveyStatus
                ? row.surveyStatus
                  .toLowerCase()
                  .split(' ')
                  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(' ')
                : ''}
            </TableCell> */}
            <TableCell sx={currencyCellStyle}>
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
                  >
                    {['a', 'b', 'c'].map((option) => (
                      <MenuItem key={option} onClick={() => handleSelect(option)}>
                        {option}
                      </MenuItem>
                    ))}
                  </Menu>
                </>
              )}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.claimsStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.finalReviewStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.financialSummaryStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.fteExpenseStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.subconExpenseStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.lastUpdatedBy}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.lastUpdatedTime}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.technicalInterviewStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.technicalSummaryStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.totalHours}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.qrePercentage !== null & row?.qrePercentage !== undefined
                ? parseFloat(row?.qrePercentage).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.fteCost ? formatCurrency(row?.fteCost, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.subconCost ? formatCurrency(row?.subconCost, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.fteQRE ? formatCurrency(row?.fteQRE, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.subconQRE ? formatCurrency(row?.subconQRE, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.totalQRE ? formatCurrency(row?.totalQRE, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.rndCredits ? formatCurrency(row?.totalQRE, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.projectStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.dataGathering}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.pendingData}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.timesheetStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.FTEExpenseStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.subconExpenseStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.lastUpdatedBy}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.lastUpdatedDate}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.notes}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ProjectsTableBody;
