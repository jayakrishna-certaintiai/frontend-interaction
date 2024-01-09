import React from "react";
import { Link } from "react-router-dom";
import { TableBody, TableRow, TableCell } from "@mui/material";
import { GoUpload } from "react-icons/go";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  py: 0.5,
  fontSize: "12px",
  color: "#404040",
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function MiniTimesheetTableBody({ filledRows }) {
  const rows = Array.from(
    { length: 10 },
    (_, index) => filledRows?.[index] || null
  );

  return (
    <>
      <TableBody>
        {rows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {/* <TableCell sx={cellStyle}>{rowIndex+1 || ""}</TableCell> */}
            <TableCell sx={cellStyle}>
              <Link to="/projects/info">
                {row?.timesheetMonth && row?.timesheetYear
                  ? row?.timesheetMonth?.substring(0, 3) +
                    " " +
                    row?.timesheetYear
                  : ""}
              </Link>
            </TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                color: row?.status === "Pending" ? "#FD5707" : "#404040",
              }}
            >
              {row?.status || ""}
            </TableCell>
            <TableCell sx={{ ...cellLinkStyle }}>
              {row?.timeSheetId || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.uploadedOn || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.uploads || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.timesheetRnDHours || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.rndExpense || ""}</TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                color:
                  row?.timesheetUncertainHours !== 0 ? "#FD5707" : "#404040",
                textDecoration:
                  row?.timesheetUncertainHours !== 0 ? "underline" : "none",
              }}
            >
              {row?.timesheetUncertainHours !== undefined
                ? row.timesheetUncertainHours
                : ""}
            </TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                color:
                  row?.timesheetReconciledHours !== 0 ? "#00A398" : "#404040",
                textDecoration:
                  row?.timesheetReconciledHours !== 0 ? "underline" : "none",
              }}
            >
              {row?.timesheetReconciledHours !== undefined
                ? row.timesheetReconciledHours
                : ""}
            </TableCell>

            <TableCell sx={cellStyle}>
              <GoUpload
                sx={{
                  color: "#9F9F9F",
                }}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default MiniTimesheetTableBody;
