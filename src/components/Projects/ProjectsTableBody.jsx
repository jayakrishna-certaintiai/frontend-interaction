import React from "react";
import { Link } from "react-router-dom";
import { TableBody, TableCell, TableRow } from "@mui/material";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function ProjectsTableBody({ data }) {
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell style={cellStyle}>{row.companyId || ""}</TableCell>
            <TableCell style={{ ...cellLinkStyle, textAlign: "left" }}>
              <Link to="/projects/info">{row.projectName || ""}</Link>
            </TableCell>
            <TableCell style={cellStyle}>{row.projectId || ""}</TableCell>
            {/* company */}
            <TableCell style={cellStyle}>{row.projectName || ""}</TableCell>
            {/* accounting */}
            <TableCell style={cellStyle}>{row.projectName || ""}</TableCell>
            <TableCell style={cellStyle}>{row.description || ""}</TableCell>
            <TableCell style={cellLinkStyle}>
              {row.projectManager || ""}
            </TableCell>
            <TableCell style={cellStyle}>{row.budget || ""}</TableCell>
            <TableCell style={cellStyle}>{row.budget || ""}</TableCell>
            <TableCell style={cellStyle}>
              {row.budget || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default ProjectsTableBody;
