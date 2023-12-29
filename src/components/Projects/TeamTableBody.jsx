import React from 'react'
import { Link } from "react-router-dom";
import { TableBody, TableRow, TableCell } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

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

function TeamTableBody({filledRows}) {
  return (
    <>
        <TableBody>
              {filledRows.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  <TableCell sx={cellStyle}>{rowIndex+1 || ""}</TableCell>
                  <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
                    <Link to="/projects/info">{row.name || ""}</Link>
                  </TableCell>
                  <TableCell sx={cellStyle}>{row.title || ""}</TableCell>
                  <TableCell sx={cellStyle}>{row.role || ""}</TableCell>
                  <TableCell sx={cellStyle}>{row.company || ""}</TableCell>
                  <TableCell sx={cellStyle}>{row.status || ""}</TableCell>
                  <TableCell sx={cellStyle}>
                    {row.startDate || ""}
                  </TableCell>
                  <TableCell sx={cellStyle}>{row.endDate || ""}</TableCell>
                  <TableCell sx={cellStyle}>{row.phone || ""}</TableCell>
                  <TableCell sx={cellStyle}>{row.email || ""}</TableCell>
                  <TableCell sx={cellStyle}>
                    {row.id && <MoreVertIcon sx={{ color: "#9F9F9F" }} />}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
    </>
  )
}

export default TeamTableBody