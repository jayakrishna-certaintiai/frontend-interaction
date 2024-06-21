import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import FormatDatetime from "../../utils/helper/FormatDatetime";
import CompanyTableCell from "../Common/CompanyTableCell";
import TimesheetTableCell from "../Common/TimesheetTableCell";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 1,
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function TimesheetTableBody({ data, currentPage, itemsPerPage }) {
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {/* <TableCell sx={cellStyle}>
              {(currentPage - 1) * itemsPerPage + rowIndex + 1 || ""}
            </TableCell> */}
            <TimesheetTableCell
              name={row?.timesheetIdentifier}
              id={row?.timesheetId}
            />
            <TableCell sx={cellStyle}>
              {row?.month && row?.year ? row?.month + " " + row?.year : ""}
            </TableCell>
            <CompanyTableCell id={row?.companyId} name={row?.companyName} />
            <TableCell sx={cellStyle}>
              {row?.status}
            </TableCell>
            <TableCell sx={cellStyle}>
              {FormatDatetime(row?.uploadedOn) || ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              <Link >{row?.uploadedBy || ""}</Link>
            </TableCell>
            {/* <TableCell sx={cellStyle}>
              {row.timesheetNonRnDHours || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row.timesheetRnDHours || ""}</TableCell> */}
            {/* <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>
              {row.timesheetUncertainHours || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398" }}>
              {row.timesheetReconciledHours || ""}
            </TableCell> */}
            <TableCell sx={cellStyle}>
              <Link >{row?.totalHours || ""}</Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default TimesheetTableBody;
