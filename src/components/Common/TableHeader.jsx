import React, { useContext, useEffect, useState } from "react";
import {
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
} from "@mui/material";
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { ClientContext } from "../../context/ClientContext";
import { ProjectContext } from "../../context/ProjectContext";
import { TimesheetContext } from "../../context/TimesheetContext";
import { CaseContext } from "../../context/CaseContext";
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import StraightIcon from '@mui/icons-material/Straight';
import { ContactContext } from "../../context/ContactContext";

const headerCellStyle = {
  fontSize: "13px",
  borderRight: "1px solid #ddd",
  borderLeft: "1px solid #ddd",
  whiteSpace: "nowrap",
  py: 1,
  textAlign: "left",
  position: "sticky",
  top: 0,
  zIndex: 10,
  backgroundColor: "#ececec",
  cursor: "pointer",
};

const headerRowStyle = {
  backgroundColor: "rgba(64, 64, 64, 0.1)",
  position: "sticky",
  top: 0,
  zIndex: 10,
  borderLeft: "1px solid #E4E4E4",
};

// Define colors
const activeColor = "#404040"; // Darker color for active arrow
const inactiveColor = "#ccc"; // Lighter color for inactive arrow

function TableHeader({ tableData, tableData2, page }) {
  const [sortField, setSortField] = useState(null); // Field to be sorted
  const [sortOrder, setSortOrder] = useState(null); // Sorting order, Asc, Dsc, or null
  const { getAccountsSortParams } = useContext(ClientContext);
  const { getProjectsSortParams } = useContext(ProjectContext);
  const { getTimeSheetsortParams } = useContext(TimesheetContext);
  const { getCaseSortParams } = useContext(CaseContext);
  const { getEmployeeSortParams } = useContext(ContactContext);
 

  useEffect(() => {
    console.log("sort params in Tsble HEader",page, sortField, sortOrder)
    if (page === "accounts") getAccountsSortParams({ sortField, sortOrder });
    if (page === "projects") getProjectsSortParams({ sortField, sortOrder });
    if (page === "timeSheet") getTimeSheetsortParams({ sortField, sortOrder });
    if (page === "cases") getCaseSortParams({ sortField, sortOrder });
    if (page === "contacts") getEmployeeSortParams({ sortField, sortOrder });
  }, [sortField, sortOrder, page]);

  const handleColumnClick = (column) => {
    if (sortField === column) {
      if (sortOrder === "asc") {
        setSortOrder("dsc");
      } else if (sortOrder === "dsc") {
        setSortOrder(null);
        setSortField(null); 
      } else {
        setSortOrder("asc");
      }
    } else {
      setSortField(column);
      setSortOrder("asc");
    }
  };

  const renderSortIcons = (column) => {
    let upColor = activeColor;
    let downColor = activeColor;

    if (sortField === column) {
      if (sortOrder === "asc") {
        upColor = inactiveColor; // Downward arrow is active
      } else if (sortOrder === "dsc") {
        downColor = inactiveColor; // Upward arrow is active
      }
    }

    return (
      <>
        <StraightIcon fontSize="small" style={{ color: upColor, opacity: 0.6, marginRight: -5, fontSize: "17px"}} />
        <StraightIcon
        fontSize="small"
        style={{
          color: downColor,
          opacity: 0.6,
          marginLeft: -5,
           fontSize: "17px",
          transform: "rotate(180deg)", // Rotates the icon by 180 degrees
        }}
      />
      </>
    );
  };

  return (
    <TableHead>
      <TableRow sx={headerRowStyle}>
        {tableData?.columns?.map((column, index) => (
          <TableCell
            key={index}
            sx={{
              ...headerCellStyle,
              textAlign: index === 0 ? "left" : "center",
            }}
            onClick={() => handleColumnClick(column)}
          >
            {column}
            
              <IconButton size="small">
                {renderSortIcons(column)}
              </IconButton>
           
          </TableCell>
        ))}
        {tableData2?.columns?.map((column, index) => (
          <TableCell
            key={index}
            sx={{
              ...headerCellStyle,
              textAlign: index === 0 ? "left" : "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
            onClick={() => handleColumnClick(column)}
          >
            {column}
            
              <IconButton size="small">
                {renderSortIcons(column)}
              </IconButton>
           
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

export default TableHeader;
