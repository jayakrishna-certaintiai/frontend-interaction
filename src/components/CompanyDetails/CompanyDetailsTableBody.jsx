import React from "react";
import { TableBody, TableRow, TableCell } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  py: 0.5,
  fontSize: "12px",
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function CompanyDetailsTableBody({ filledRows }) {
  const rows = Array.from(
    { length: 10 },
    (_, index) => filledRows?.[index] || null
  );

  return (
    <>
      <TableBody>
        {rows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>{rowIndex + 1 || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle}}>
              {(row?.firstName && row?.lastName) ? row?.firstName + " " + row?.lastName : ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.employeeTitle || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.phone || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.email || ""}</TableCell>
            <TableCell sx={cellStyle}>
              <MoreVertIcon sx={{ color: "#9F9F9F" }} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CompanyDetailsTableBody;
