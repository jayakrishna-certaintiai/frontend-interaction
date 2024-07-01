import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import CompanyTableCell from "../Common/CompanyTableCell";
import ContactTableCell from "../Common/ContactTableCell";
import ProjectTableCell from "../Common/ProjectTableCell";
import PortfolioTableCell from "../Common/PortfolioTableCell";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 1,
};

const currencyCellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "right",
  fontSize: "13px",
  py: 1,
}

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
            <ProjectTableCell id={row?.projectId} name={row?.projectName} />
            <ProjectTableCell id={row?.projectId} name={row?.projectCode} />
            {/* <TableCell sx={cellStyle}>{row.projectCode || ""}</TableCell> */}
            <CompanyTableCell id={row?.companyId} name={row?.companyName} />
            <TableCell sx={cellStyle}>{row?.accountingYear || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.spocName || ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.TotalExpense && (String.fromCharCode(parseInt(row?.symbol, 16)))}
              {row?.TotalExpense
                ? parseFloat(parseFloat(row.TotalExpense).toFixed(2)).toLocaleString('en-us')
                : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.RnDExpenseCumulative && (String.fromCharCode(parseInt(row?.symbol, 16)))}
              {row?.RnDExpenseCumulative
                ? 
                parseFloat(parseFloat(row.RnDExpenseCumulative).toFixed(2)).toLocaleString('en-us')
                : ""}
            </TableCell>
            {/* <TableCell
              sx={{
                ...cellStyle,
                textTransform: "capitalize",
                textAlign: "left",
              }}
            >
              {row?.description || ""}
            </TableCell> */}
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ProjectsTableBody;
