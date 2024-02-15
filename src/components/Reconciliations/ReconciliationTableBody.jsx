import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { TableBody, TableCell, TableRow } from "@mui/material";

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

function ReconciliationTableBody({ data, currentPage, itemsPerPage }) {
  const navigate = useNavigate();

  const handleReconciliationClick = (reconciliationId) => {
    navigate(
      `/workbench/details?workbenchId=${encodeURIComponent(reconciliationId)}`
    );
  };

  const handleTimesheetClick = (timesheetId) => {
    navigate(
      `/timesheets/details?timesheetId=${encodeURIComponent(timesheetId)}`
    );
  };

  const handleProjectClick = (projectId) => {
    navigate(`/projects/info?projectId=${encodeURIComponent(projectId)}`);
  };
  const handleCompanyClick = (clientId) => {
    navigate(`/clients/info?clientId=${encodeURIComponent(clientId)}`);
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
              <span onClick={() => handleReconciliationClick(row?.reconcileId)}>
                {row?.reconciliationIdentifier || ""}
              </span>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.reconcileRevision || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>
              <span onClick={() => handleTimesheetClick(row?.timesheetId)}>
                {row?.timesheetId}
              </span>
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.timesheetMonth && row?.timesheetYear
                ? row?.timesheetMonth + "/" + row?.timesheetYear
                : ""}
            </TableCell>
            <TableCell sx={{...cellLinkStyle, textAlign:"left"}}>
              <span onClick={() => handleProjectClick(row?.projectId)}>
                {row?.projectName}
              </span>
            </TableCell>
            <TableCell sx={{...cellLinkStyle, textAlign:"left"}}>
              <span onClick={() => handleCompanyClick(row?.companyId)}>
                {row?.companyName}
              </span>
            </TableCell>
            {/* <TableCell sx={cellLinkStyle}>
              <Link to="contacts/info">{row?.projectManager || ""}</Link>
            </TableCell> */}
            <TableCell sx={cellStyle}>
              {row?.routineHours || ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.rndHours || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>
              {row?.uncertainHours || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398" }}>
              {row?.reconcileRnDHoursOverride || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ReconciliationTableBody;
