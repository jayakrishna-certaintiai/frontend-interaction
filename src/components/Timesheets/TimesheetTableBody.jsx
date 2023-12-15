import React from "react";
import { Link } from "react-router-dom";
import { TableBody, TableCell, TableRow } from "@mui/material";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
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
            <TableCell style={cellStyle}>{row.id || ""}</TableCell>
            <TableCell style={{ ...cellLinkStyle, textAlign: "left" }}>
              <Link to="/timesheets/details">{row.timesheetName || ""}</Link>
            </TableCell>
            <TableCell style={cellStyle}>{row.month || ""}</TableCell>
            <TableCell style={cellLinkStyle}>{row.project || ""}</TableCell>
            <TableCell style={cellLinkStyle}>{row.company || ""}</TableCell>
            <TableCell style={cellLinkStyle}>
              {row.projectManager || ""}
            </TableCell>
            <TableCell style={cellStyle}>{row.uploadedOn || ""}</TableCell>
            <TableCell style={cellLinkStyle}>{row.uploadedBy || ""}</TableCell>
            <TableCell style={cellStyle}>{row.nonRnD || ""}</TableCell>
            <TableCell style={cellStyle}>{row.RnD || ""}</TableCell>
            <TableCell style={{ ...cellStyle, color: "#FD5707" }}>
              {row.uncertainHrs || ""}
            </TableCell>
            <TableCell style={{ ...cellStyle, color: "#00A398" }}>
              {row.reconciledHrs || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default TimesheetTableBody;
