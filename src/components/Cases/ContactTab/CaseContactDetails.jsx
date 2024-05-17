import MoreVertIcon from "@mui/icons-material/MoreVert";
import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import ContactTableCell from "../../Common/ContactTableCell";
import ProjectTableCell from "../../Common/ProjectTableCell";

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

function CaseContactDetails({ filledRows }) {
  const rows =
    filledRows?.length > 10
      ? filledRows
      : Array.from({ length: 10 }, (_, index) => filledRows?.[index] || null);
  return (
    <>
      <TableBody>
        {rows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <ContactTableCell
              id={row?.contactId}
              name={`${row?.FirstName + " " + row?.LastName}`}
            />
            <TableCell sx={cellStyle}>{row?.email || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.employeeTitle || ""}</TableCell>
            {/* <TableCell sx={cellStyle}>{row?.phone || ""}</TableCell> */}
            <TableCell sx={cellStyle}>{row?.role || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.phone || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.association || ""}</TableCell>
            <ProjectTableCell
              id={row?.projectId}
              name={`${row?.projectName}`}
            />
            <TableCell sx={cellStyle}>{row?.sendSurvey || ""}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CaseContactDetails;
