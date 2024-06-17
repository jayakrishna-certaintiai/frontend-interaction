import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import ProjectTableCell from "../Common/ProjectTableCell";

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

function CompanyProjectsTableBody({ filledRows }) {
  const rows =
    filledRows?.length > 10
      ? filledRows
      : Array.from({ length: 10 }, (_, index) => filledRows?.[index] || null);

  return (
    <>
      <TableBody>
        {rows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {/* <TableCell sx={cellStyle}>{rowIndex + 1 || ""}</TableCell> */}
            <ProjectTableCell id={row?.projectId} name={row?.projectName} />
            <TableCell sx={cellStyle}>{row?.projectCode || ""}</TableCell>
            {/* <TableCell sx={{ ...cellLinkStyle }}>
              <Link to={"/portfolios"}>{row?.PortfolioName || ""}</Link>
            </TableCell> */}
            <TableCell sx={cellStyle}>{row?.accountingYear || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.projectManager || ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.totalCosts ? new Intl.NumberFormat('en-US').format(row?.totalCosts) : ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.totalRnDCosts ? new Intl.NumberFormat('en-US').format(row?.totalRnDCosts) : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, textAlign: "left" }}>
              {row?.description || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CompanyProjectsTableBody;
