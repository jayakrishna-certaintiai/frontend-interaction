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

const tableData = {
  columns: [
    "Project ID",
    "Timesheet",
    "Month",
    "Total R&D Hours",
    "Hourly Rate",
    "R&D Expense",
    "",
  ],
  rows: [
    {
      id: 1,
      projectId: "",
      timesheet: "",
      month: "",
      rndHours: "",
      hourlyRate: "",
      rndExpense: "",
    },
  ],
};

function ContactsRndTableBody({ filledRows }) {
  const rows = Array.from(
    { length: 10 },
    (_, index) => filledRows?.[index] || null
  );
  return (
    <>
      <TableBody>
        {tableData?.rows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>{rowIndex + 1 || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              {row?.projectId}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.timesheet || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.month || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.rndHours || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.hourlyRate || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.rndExpense || ""}</TableCell>
            <TableCell sx={cellStyle}>
              <MoreVertIcon sx={{ color: "#9F9F9F" }} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ContactsRndTableBody;
