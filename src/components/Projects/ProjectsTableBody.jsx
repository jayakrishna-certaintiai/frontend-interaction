import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import CompanyTableCell from "../Common/CompanyTableCell";
import ProjectTableCell from "../Common/ProjectTableCell";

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
            {/* <TableCell sx={cellStyle}>{row?.accountingYear || ""}</TableCell> */}
            {/* <TableCell sx={{ ...cellStyle, textAlign: "center" }}>
              {row?.accountingYear ? `FY ${+(row?.accountingYear) - 3}-${row?.accountingYear.slice(-2)}` : ""}
            </TableCell> */}
            <TableCell sx={{ ...cellStyle, textAlign: "center" }}>
              {row?.accountingYear ? `FY ${+(row?.accountingYear) - 3}-${(+(row?.accountingYear) - 2).toString().slice(-2)}` : ""}
            </TableCell>

            <TableCell sx={{ ...cellStyle, color: "#FD5707", textAlign: "left" }}>
              {row?.spocName || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707", textAlign: "left" }}>
              {row?.spocEmail || ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.TotalExpense && (String.fromCharCode(parseInt(row?.symbol, 16)))}
              {row?.TotalExpense
                ? parseFloat(row?.TotalExpense).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.rndExpense && (String.fromCharCode(parseInt(row?.symbol, 16)))}
              {row?.rndExpense
                ? parseFloat(row?.rndExpense).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell>
            {/* <TableCell sx={currencyCellStyle}>
              {row?.TotalExpense && (String.fromCharCode(parseInt(row?.symbol, 16)))}
              {row?.TotalExpense
                ? parseFloat(parseFloat(row?.TotalExpense).toFixed(2)).toLocaleString('en-us')
                : ""}
            </TableCell> */}
            {/* <TableCell sx={currencyCellStyle}>
              {row?.rndExpense && (String.fromCharCode(parseInt(row?.symbol, 16)))}
              {row?.rndExpense
                ?
                parseFloat(parseFloat(row?.rndExpense).toFixed(2)).toLocaleString('en-us')
                : ""}
            </TableCell> */}
            <TableCell sx={cellStyle}>
              {row?.rndPotential?.toLocaleString('en-US') || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ProjectsTableBody;
