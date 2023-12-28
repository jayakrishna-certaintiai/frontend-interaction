import React from "react";
import { Link } from "react-router-dom";
import { TableBody, TableCell, TableRow } from "@mui/material";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py:1
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function TimesheetTableBody({ filledRows }) {
  return (
    <>
      <TableBody>
        {filledRows.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>{rowIndex+1 || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <Link to="/timesheets/details">{row.timesheetName || ""}</Link>
            </TableCell>
            <TableCell sx={cellStyle}>{row.month || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row.project || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row.company || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>
              {row.projectManager || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row.uploadedOn || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row.uploadedBy || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.nonRnD || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.RnD || ""}</TableCell>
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

export default TimesheetTableBody;
