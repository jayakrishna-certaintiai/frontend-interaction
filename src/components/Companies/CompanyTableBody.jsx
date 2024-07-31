import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import CompanyTableCell from "../Common/CompanyTableCell";
import PortfolioTableCell from "../Common/PortfolioTableCell";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "left",
  fontSize: "13px",
  py: 1,
};

const currencyCellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "right",
  fontSize: "13px",
  py: 1,
  color: "#FD5707"
}

const cellLinkStyle = {
  ...cellStyle,
  textAlign: "right",
  color: "#00A398"
};

function CompanyTableBody({ filledRows, currentPage, itemsPerPage }) {
  return (
    <>
      <TableBody>
        {filledRows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <CompanyTableCell id={row?.companyId} name={row?.companyName} />
            <TableCell sx={cellStyle}>{row?.companyIdentifier || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "center" }}>
              <Link to="/projects">
                <span style={{ color: "#00A398", textDecoration: "underline", cursor: "pointer" }}>{row?.projectsCount || ""}</span>
              </Link>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.billingCountry || ""}</TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.totalProjectCost && (String.fromCharCode(parseInt(row?.currencySymbol, 16)))}
              {row?.totalProjectCost
                ? parseFloat(row?.totalProjectCost).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell>
            {/* <TableCell sx={currencyCellStyle}>
              {row?.totalRnDCost && (String.fromCharCode(parseInt(row?.currencySymbol, 16)))}
              {row?.totalRnDCost
                ? parseFloat(row?.totalRnDCost).toLocaleString('en-US')
                : ""}
            </TableCell> */}
            <TableCell sx={currencyCellStyle}>
              {row?.totalRnDCost && (String.fromCharCode(parseInt(row?.currencySymbol, 16)))}
              {row?.totalRnDCost
                ? parseFloat(row?.totalRnDCost).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell>

            <TableCell sx={cellStyle}>
              <Link to="/employees/info">{row?.primaryContact || ""}</Link>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.phone || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.email || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CompanyTableBody;
