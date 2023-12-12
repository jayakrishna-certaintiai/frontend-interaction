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

function CompanyTableBody({ filledRows }) {
  return (
    <>
      <TableBody>
        {filledRows.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell style={cellStyle}>{row.id || ""}</TableCell>
            <TableCell style={{ ...cellLinkStyle, textAlign: "left" }}>
              <Link to="/companies/info">{row.companyName || ""}</Link>
            </TableCell>
            <TableCell style={cellLinkStyle}>{row.projects || ""}</TableCell>
            <TableCell style={cellStyle}>{row.companySite || ""}</TableCell>
            <TableCell style={cellStyle}>{row.billingState || ""}</TableCell>
            <TableCell style={cellStyle}>{row.type || ""}</TableCell>
            <TableCell style={cellLinkStyle}>{row.spoc || ""}</TableCell>
            <TableCell style={cellStyle}>{row.phone || ""}</TableCell>
            <TableCell style={cellStyle}>{row.mail || ""}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CompanyTableBody;
