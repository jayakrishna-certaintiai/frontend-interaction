import React from "react";
import { Link } from "react-router-dom";
import { TableBody, TableRow, TableCell } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import FormatDatetime from "../../utils/helper/FormatDatetime";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  py: 1.5,
  fontSize: "12px",
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function TeamTableBody({ filledRows, rowsPerPage }) {
  const rows = Array.from(
    { length: rowsPerPage || 10 },
    (_, index) => filledRows?.[index] || null
  );

  return (
    <>
      <TableBody>
        {rows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {/* <TableCell sx={cellStyle}>{rowIndex + 1 || ""}</TableCell> */}
            <TableCell sx={{ ...cellStyle, textAlign: "left" }}>
              {/* <Link to="/projects/info"> */}
              {row?.contactFirstName && row?.contactLastName
                ? row.contactFirstName + " " + row.contactLastName
                : ""}
              {/* </Link> */}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.contactTitle || ""}</TableCell>
            {/* <TableCell sx={cellStyle}>{row?.projectRole || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.companyName || ""}</TableCell> */}
            <TableCell sx={cellStyle}>{row?.projectRole || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.companyName || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.projectRole || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, textTransform: "capitalize" }}>{row?.status || ""}</TableCell>
            <TableCell sx={cellStyle}>{FormatDatetime(row?.startDate) || ""}</TableCell>
            <TableCell sx={cellStyle}>{FormatDatetime(row?.EndDate) || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.phone || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.contactEmail || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.contactFirstName && <MoreVertIcon sx={{ color: "#9F9F9F" }} />}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default TeamTableBody;
