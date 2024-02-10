import React from "react";
import { Link, useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();

  const handleTimesheetClick = (timesheetId) => {
    navigate(
      `/timesheets/details?timesheetId=${encodeURIComponent(timesheetId)}`
    );
  };

  const handleCompanyClick = (companyId) => {
    navigate(`/clients/info?clientId=${encodeURIComponent(companyId)}`);
  };

  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>
              {(currentPage - 1) * itemsPerPage + rowIndex + 1 || ""}
            </TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <span onClick={() => handleTimesheetClick(row?.timesheetId)}>
                {row?.timesheetIdentifier || ""}
              </span>
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.month && row?.year ? row?.month + " " + row?.year : ""}
            </TableCell>
            {/* <TableCell sx={cellLinkStyle}>{row?.userId || ""}</TableCell> */}
            <TableCell sx={cellLinkStyle}>
              <span onClick={() => handleCompanyClick(row?.companyId)}>
                {row?.companyName || ""}
              </span>
            </TableCell>
            <TableCell sx={cellStyle}>
              {FormatDatetime(row?.uploadedOn) || ""}
            </TableCell>
            <TableCell sx={cellLinkStyle}>
              <Link to="/contacts/info">{row?.uploadedBy || ""}</Link>
            </TableCell>
            <TableCell sx={cellStyle}>{row.timesheetNonRnDHours || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.timesheetRnDHours || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>
              {row.timesheetUncertainHours || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398" }}>
              {row.timesheetReconciledHours || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default TimesheetTableBody;
