import React from 'react'
import { Link } from "react-router-dom";
import { TableBody, TableCell, TableRow } from "@mui/material";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  px:0.5,
  fontSize: "12px"
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function PanelTableBody({filledRows}) {
  return (
    <>
        <TableBody>
        {filledRows.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>{row.id || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <Link to="/companies/info">{row.companyName || ""}</Link>
            </TableCell>
            <TableCell sx={cellLinkStyle}>{row.projects || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.companySite || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.billingState || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.type || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row.spoc || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.phone || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.mail || ""}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  )
}

export default PanelTableBody