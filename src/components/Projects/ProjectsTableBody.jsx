import React from "react";
// import { Link } from "react-router-dom";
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

function ProjectsTableBody({ filledRows }) {
  return (
    <>
      <TableBody>
        {filledRows.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell style={cellStyle}>{row.id || ""}</TableCell>
            <TableCell style={{ ...cellLinkStyle, textAlign: "left" }}>
              {row.projectName || ""}
              {/* <Link to="/companies/info">{row.companyName || ""}</Link> */}
            </TableCell>
            <TableCell style={cellStyle}>{row.projectID || ""}</TableCell>
            <TableCell style={cellStyle}>{row.company || ""}</TableCell>
            <TableCell style={cellStyle}>{row.accounting || ""}</TableCell>
            <TableCell style={cellStyle}>{row.description || ""}</TableCell>
            <TableCell style={cellLinkStyle}>
              {row.projectManager || ""}
            </TableCell>
            <TableCell style={cellStyle}>{row.totalExpense || ""}</TableCell>
            <TableCell style={cellStyle}>{row.rndExpense || ""}</TableCell>
            <TableCell style={cellStyle}>
              {row.rndExpenseOverride || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ProjectsTableBody;
