import React from "react";
import { TableBody, TableRow, TableCell } from "@mui/material";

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

function CompanyProjectsTableBody({ filledRows }) {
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
              {row?.projectName}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.projectId || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle}}>{row?.portfolio || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.accYear || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.description || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.projectManager || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.totalExpense || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.rndExpense || ""}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CompanyProjectsTableBody;
