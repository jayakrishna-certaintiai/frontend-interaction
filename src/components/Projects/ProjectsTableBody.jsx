import React from "react";
import { Link, useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();

  const handleProjectClick = (projectId) => {
    navigate(`/projects/info?projectId=${encodeURIComponent(projectId)}`);
  };

  const handleCompanyClick = (companyId) => {
    navigate(`/clients/info?clientId=${encodeURIComponent(companyId)}`);
  };

  const handleManagerClick = (id) => {
    navigate(`/contacts/info?contactId=${encodeURIComponent(id)}`);
  };
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>
              {(currentPage - 1) * itemsPerPage + rowIndex + 1 || ""}
            </TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <span onClick={() => handleProjectClick(row?.projectId)}>
                {row?.projectName || ""}
              </span>
            </TableCell>
            <TableCell sx={cellStyle}>{row.projectIdentifier || ""}</TableCell>
            {/* company */}
            <TableCell sx={cellLinkStyle}>
              <span onClick={() => handleCompanyClick(row?.companyId)}>
                {row?.companyName || ""}
              </span>
            </TableCell>
            <TableCell sx={cellLinkStyle}>
              <Link to="/portfolios">{row?.projectPortfolio || ""}</Link>
            </TableCell>
            {/* accounting */}
            <TableCell sx={cellStyle}>{row?.accountingYear || ""}</TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                textTransform: "capitalize",
                textAlign: "left",
              }}
            >
              {row?.description || ""}
            </TableCell>

            <TableCell sx={cellLinkStyle}>
              <span onClick={() => handleManagerClick(row?.contactId)}>
                {row?.firstName} {row?.lastName}
              </span>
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
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ProjectsTableBody;
