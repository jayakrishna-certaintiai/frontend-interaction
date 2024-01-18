import React from "react";
import { Link } from "react-router-dom";
import { TableBody, TableCell, TableRow } from "@mui/material";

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
            <TableCell sx={cellStyle}>{(currentPage - 1) * itemsPerPage + rowIndex + 1 || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <Link to="/projects/info">{row?.projectName || ""}</Link>
            </TableCell>
            <TableCell sx={cellStyle}>{row.projectId || ""}</TableCell>
            {/* company */}
            <TableCell sx={cellLinkStyle}>{row?.companyId || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row?.projectPortfolio || ""}</TableCell>
            {/* accounting */}
            <TableCell sx={cellStyle}>{row?.accountingYear || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.description || ""}</TableCell>

            <TableCell sx={cellLinkStyle}>
              <Link to="/contacts/info">{row?.projectManager || "N/A"}</Link>
            </TableCell>

            <TableCell sx={cellStyle}>{row?.TotalExpense || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.RnDExpenseCumulative || ""}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ProjectsTableBody;
