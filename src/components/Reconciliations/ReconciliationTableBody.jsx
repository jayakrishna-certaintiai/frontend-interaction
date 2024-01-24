import React from "react";
import { Link } from "react-router-dom";
import { TableBody, TableCell, TableRow } from "@mui/material";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 1,
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function ReconciliationTableBody({ data, currentPage, itemsPerPage }) {
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>
              {(currentPage - 1) * itemsPerPage + rowIndex + 1 || ""}
            </TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <Link to="/reconciliations/details">
                {row?.reconcileId || ""}
              </Link>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.reconcileRevision || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row?.timesheetId || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.month || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row?.project || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row.company || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row?.projectManager || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.reconcileNonRnDHoursOverride || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.reconcileRnDHoursOverride || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>
              {row.uncertainHrs || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398" }}>
              {row.reconciledHrs || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ReconciliationTableBody;
