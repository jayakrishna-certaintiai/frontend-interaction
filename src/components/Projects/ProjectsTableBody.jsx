import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import CompanyTableCell from "../Common/CompanyTableCell";
import ProjectTableCell from "../Common/ProjectTableCell";
import { formatFyscalYear } from "../../utils/helper/FormatFiscalYear";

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
  color: "#FD5707",
}

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

const ProjectsTableBody = ({ data }) => {

  function toCamelCaseWithFirstLetterCapital(str) {
    const camelCaseStr = str
      .toLowerCase()
      .replace(/[-_ ]+(\w)/g, (_, c) => c.toUpperCase());
    return camelCaseStr.charAt(0).toUpperCase() + camelCaseStr.slice(1);
  }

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


  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>

            <ProjectTableCell id={row?.projectId} name={row?.projectCode} />
            <ProjectTableCell id={row?.projectId} name={row?.projectName} />
            <CompanyTableCell id={row?.companyId} name={row?.companyName} />
            <TableCell sx={{ ...cellStyle, textAlign: "center" }}>
              {row?.fiscalYear ? formatFyscalYear(row?.fiscalYear) : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707", textAlign: "left" }}>
              {row?.surveyStatus ? toCamelCaseWithFirstLetterCapital(row.surveyStatus) : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707", textAlign: "left" }}>
              {row?.spocName || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.spocEmail || ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.TotalExpense ? formatCurrency(row?.TotalExpense, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.rndExpense !== null & row?.rndExpense !== undefined ? formatCurrency(row?.rndExpense, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.rndPotential !== null & row?.rndPotential !== undefined
                ? parseFloat(row?.rndPotential).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell>
            {/* <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.qrePercentage !== null & row?.qrePercentage !== undefined
                ? parseFloat(row?.qrePercentage).toFixed(2).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                : ""}
            </TableCell> */}
            {/* <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.fteCost ? formatCurrency(row?.fteCost, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.subconCost ? formatCurrency(row?.subconCost, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.fteQRE ? formatCurrency(row?.fteQRE, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, color: "#00A398", textAlign: "left" }}>
              {row?.subconQRE ? formatCurrency(row?.subconQRE, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.totalQRE ? formatCurrency(row?.totalQRE, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.rndCredits ? formatCurrency(row?.totalQRE, "en-US", row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.projectStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.dataGathering}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.pendingData}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.timesheetStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.FTEExpenseStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.subconExpenseStatus}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.lastUpdatedBy}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.lastUpdatedDate}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.notes}
            </TableCell> */}
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ProjectsTableBody;
