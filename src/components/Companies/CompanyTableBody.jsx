import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import CompanyTableCell from "../Common/CompanyTableCell";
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

function CompanyTableBody({ filledRows, currentPage, itemsPerPage }) {
  return (
    <>
      <TableBody>
        {filledRows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {/* <TableCell sx={cellStyle}>
              {(currentPage - 1) * itemsPerPage + rowIndex + 1 || ""}
            </TableCell> */}
            <CompanyTableCell id={row?.companyId} name={row?.companyName} />
            <TableCell sx={cellStyle}>{row?.companyIdentifier || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>
              <Link to="/projects">{row?.projectsCount || ""}</Link>
            </TableCell>
            {/* <PortfolioTableCell name={row?.portfoliosCount || ""} /> */}
            <TableCell sx={cellStyle}>{row?.billingCountry || ""}</TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.totalProjectCost && (String.fromCharCode(parseInt(row?.currencySymbol, 16)))}
              {row?.totalProjectCost
                ? parseFloat(row?.totalProjectCost).toLocaleString('en-US')
                : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.totalRnDCost && (String.fromCharCode(parseInt(row?.currencySymbol, 16)))}
              {row?.totalRnDCost
                ? parseFloat(row?.totalRnDCost).toLocaleString('en-US')
                : ""}
            </TableCell>
            <TableCell sx={cellLinkStyle}>
              <Link to="/contacts/info">{row?.primaryContact || ""}</Link>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.phone || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, textAlign: "left" }}>
              {row?.email || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CompanyTableBody;
