import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import FormatDatetime from "../../utils/helper/FormatDatetime";
import TimesheetTableCell from "../Common/TimesheetTableCell";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  py: 0.5,
  fontSize: "12px",
  color: "#404040",
  height: "30px",
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function MiniTimesheetTableBody({ filledRows, rowsPerPage }) {
  const rows = Array.from(
    { length: rowsPerPage || 10 },
    (_, index) => filledRows?.[index] || null
  );

  return (
    <>
      <TableBody>
        {rows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>
              {/* <Link to="/projects/info"> */}
              {row?.timesheetMonth && row?.timesheetYear
                ? row?.timesheetMonth?.substring(0, 3) +
                " " +
                row?.timesheetYear
                : ""}
              {/* </Link> */}
            </TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                color:
                  row?.reconcileStatus === "Pending" ? "#FD5707" : "#404040",
              }}
            >
              {row?.reconcileStatus || ""}
            </TableCell>
            <TimesheetTableCell name={row?.timesheetId} id={row?.timesheetId} />
            <TableCell sx={cellStyle}>
              {FormatDatetime(row?.uploadedOn) || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.totalHours?.toLocaleString('en-US') || ""}</TableCell>
            {/* <TableCell sx={cellStyle}>
              {row?.reconciliationIdentifier || ""}
            </TableCell> */}
            {/* <TableCell sx={cellStyle}>{row?.rndHours || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.rndExpense || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.uncertainHours !== undefined ? row.uncertainHours : ""}
            </TableCell> */}
            {/* <TableCell sx={cellStyle}>
              {row?.reconciledHours !== undefined ? row.reconciledHours : ""}
            </TableCell> */}
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default MiniTimesheetTableBody;
