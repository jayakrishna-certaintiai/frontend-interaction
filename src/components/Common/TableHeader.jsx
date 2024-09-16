import React, { useContext, useEffect, useState } from "react";
import {
  TableCell,
  TableHead,
  TableRow,
  IconButton,
} from "@mui/material";
import ArrowDropUpIcon from '@mui/icons-material/ArrowDropUp';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { ClientContext } from "../../context/ClientContext";
import { ProjectContext } from "../../context/ProjectContext";

const headerCellStyle = {
  fontSize: "13px",
  borderRight: "1px solid #ddd",
  whiteSpace: "nowrap",
  py: 1,
  textAlign: "left",
  position: "sticky",
  top: 0,
  zIndex: 1,
  backgroundColor: "#ececec",
  cursor: "pointer",
};

const headerRowStyle = {
  backgroundColor: "rgba(64, 64, 64, 0.1)",
  position: "sticky",
  top: 0,
  zIndex: 1,
};

function TableHeader({ tableData, tableData2, page }) {
  const [sortField, setSortField] = useState(null); // Field to be sorted
  const [sortOrder, setSortOrder] = useState(null); // Sorting order, Asc, Dsc, or null
  const { getAccountsSortParams } = useContext(ClientContext);
  const { getProjectsSortParams } = useContext(ProjectContext);

  useEffect(() => {
    console.log("sort order and sort field in tableHeader:", sortField, sortOrder);
    if (page === "accounts") getAccountsSortParams({ sortField, sortOrder });
    if (page === "projects") getProjectsSortParams({ sortField, sortOrder });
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
    if (sortField === column) {
      if (sortOrder === "dsc") {
        return <ArrowDropUpIcon fontSize="small" />;
      }
      if (sortOrder === "asc") {
        return <ArrowDropDownIcon fontSize="small" />;
      }
    }
    return (
      <>
        <ArrowDropUpIcon fontSize="small" />
        <ArrowDropDownIcon fontSize="small" />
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
