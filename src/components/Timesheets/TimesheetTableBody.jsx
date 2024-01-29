import React from "react";
import { Link } from "react-router-dom";
import { TableBody, TableCell, TableRow } from "@mui/material";
import FormatDatetime from "../../utils/helper/FormatDatetime";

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
            <TableCell sx={cellStyle}>
              {(currentPage - 1) * itemsPerPage + rowIndex + 1 || ""}
            </TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <Link to="/timesheets/details">{row?.timesheetId || ""}</Link>
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.month && row?.year ? row?.month + " " + row?.year : ""}
            </TableCell>
            {/* <TableCell sx={cellLinkStyle}>{row?.userId || ""}</TableCell> */}
            <TableCell sx={cellLinkStyle}><Link to="/companies/info">{row.companyName || ""}</Link></TableCell>
            <TableCell sx={cellStyle}>{FormatDatetime(row?.uploadedOn) || ""}</TableCell>
            <TableCell sx={cellLinkStyle}><Link to="/contacts/info">{row?.uploadedBy || ""}</Link></TableCell>
            <TableCell sx={cellStyle}>{row.nonRnD || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.RnD || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>
              {row.uncertainHrs || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398" }}>
              {row.reconciledHrs || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default TimesheetTableBody;
