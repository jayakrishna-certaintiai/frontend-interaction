import { TableBody, TableCell, TableRow } from "@mui/material";
import React, { useEffect, useState } from "react";
import ProjectTableCell from "../Common/ProjectTableCell";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  py: 0.5,
  fontSize: "12px",
};
const currencyCellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "right",
  py: 0.5,
  fontSize: "12px",
  color: "#FD5707"
};



function CompanyProjectsTableBody({ filledRows }) {
  const rows =
    filledRows?.length > 10
      ? filledRows
      : Array.from({ length: 10 }, (_, index) => filledRows?.[index] || null);
  const [symbol, setSymbol] = useState("");

  function formatCurrency(amount, locale, currency) {
    // Create a new Intl.NumberFormat instance
    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    });

    // Format the amount
    let formattedAmount = formatter.format(amount);

    // Remove only alphabetic characters from the formatted string
    formattedAmount = formattedAmount.replace(/[a-zA-Z]/g, '').trim();

    return formattedAmount;
  }

  const getSymbol = (sym) => {
    const codePoint = parseInt(sym, 16);
    const symb = String.fromCharCode(codePoint);
    setSymbol(symb);
  };

  useEffect(() => {
    const row = rows[0];
    const sym = row?.symbol;
    getSymbol(sym);
  }, [rows])

  return (
    <>
      <TableBody>
        {rows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <ProjectTableCell id={row?.projectId} name={row?.projectName} />
            <ProjectTableCell id={row?.projectId} name={row?.projectCode} />
            {/* <TableCell sx={cellStyle}>{row?.accountingYear || ""}</TableCell> */}
            <TableCell sx={cellStyle}>
              {row?.accountingYear ? `FY ${+(row?.accountingYear) - 1}-${row?.accountingYear.slice(-2)}` : ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.spocName || ""}
            </TableCell>
            {/* <TableCell sx={currencyCellStyle}>
              {row?.totalCosts ? `${symbol}${new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(row?.totalCosts)}` : ""}
            </TableCell> */}
            <TableCell sx={currencyCellStyle}>
              {row?.totalCosts ? formatCurrency(row?.totalCosts, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            {/* <TableCell sx={currencyCellStyle}>
              {row?.rndExpense ? `${symbol}${new Intl.NumberFormat('en-US').format(row?.rndExpense)}` : ""}
            </TableCell> */}
            <TableCell sx={currencyCellStyle}>
              {row?.rndExpense ? formatCurrency(row?.rndExpense, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.rndPotential !== undefined ? `${new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(row.rndPotential)}` : ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CompanyProjectsTableBody;