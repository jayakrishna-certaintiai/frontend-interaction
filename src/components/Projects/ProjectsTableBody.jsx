import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import CompanyTableCell from "../Common/CompanyTableCell";
import ContactTableCell from "../Common/ContactTableCell";
import ProjectTableCell from "../Common/ProjectTableCell";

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

function ProjectsTableBody({ data, currentPage, itemsPerPage }) {
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>
              {(currentPage - 1) * itemsPerPage + rowIndex + 1 || ""}
            </TableCell>
            <ProjectTableCell id={row?.projectId} name={row?.projectName} />
            <TableCell sx={cellStyle}>{row.projectIdentifier || ""}</TableCell>
            <CompanyTableCell id={row?.companyId} name={row?.companyName} />
            <TableCell sx={cellLinkStyle}>
              <Link to="/portfolios">{row?.PortfolioName || ""}</Link>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.accountingYear || ""}</TableCell>
            <ContactTableCell
              id={row?.contactId}
              name={
                row?.firstName && row?.lastName
                  ? row?.firstName + " " + row?.lastName
                  : ""
              }
            />
            <TableCell sx={cellStyle}>
              {row?.TotalExpense
                ? parseFloat(row?.TotalExpense)?.toFixed(2)
                : ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.RnDExpenseCumulative
                ? parseFloat(row?.RnDExpenseCumulative)?.toFixed(2)
                : ""}
            </TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                textTransform: "capitalize",
                textAlign: "left",
              }}
            >
              {row?.description || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ProjectsTableBody;
