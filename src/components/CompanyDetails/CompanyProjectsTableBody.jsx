import React from "react";
import { TableBody, TableRow, TableCell } from "@mui/material";
import { useNavigate } from "react-router";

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

  const navigate = useNavigate();

  const handleProjectClick = (projectId) => {
    navigate(`/projects/info?projectId=${encodeURIComponent(projectId)}`);
  };

  return (
    <>
      <TableBody>
        {rows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>{rowIndex + 1 || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <span onClick={() => handleProjectClick(row?.projectId)}>
                {row?.projectName || ""}
              </span>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.projectId || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle }}>
              {row?.projectPortfolio || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.accountingYear || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.firstName && row?.lastName
                ? row?.firstName + " " + row?.lastName
                : ""}
            </TableCell>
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
