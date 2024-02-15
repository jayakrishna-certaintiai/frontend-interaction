import React from "react";
import { useNavigate, Link } from "react-router-dom";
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

function CompanyTableBody({ filledRows, currentPage, itemsPerPage }) {
  const navigate = useNavigate();

  const handleCompanyClick = (companyId) => {
    navigate(`/clients/info?clientId=${encodeURIComponent(companyId)}`);
  };

  return (
    <>
      <TableBody> 
        {filledRows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>{(currentPage - 1) * itemsPerPage + rowIndex + 1 || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <span 
                onClick={() => handleCompanyClick(row?.companyId)}
              >
                {row?.companyName || ""}
              </span>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.companyIdentifier || ""}</TableCell>
            <TableCell sx={cellLinkStyle}><Link to="/projects">{row?.projectsCount || ""}</Link></TableCell>
            <TableCell sx={cellLinkStyle}><Link to="/portfolios">{row?.portfoliosCount || ""}</Link></TableCell>
            <TableCell sx={cellStyle}>{row?.billingAddress || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.companyType || ""}</TableCell>
            <TableCell sx={cellLinkStyle}><Link to="/contacts/info">{row?.primaryContact || ""}</Link></TableCell>
            <TableCell sx={cellStyle}>{row?.phone || ""}</TableCell>
            <TableCell sx={{...cellStyle, textAlign:"left"}}>{row?.email || ""}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CompanyTableBody;
