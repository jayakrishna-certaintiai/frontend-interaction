import React from 'react'
import { Link } from "react-router-dom";
import { TableBody, TableRow, TableCell } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { VscFilePdf } from "react-icons/vsc";

const cellStyle = {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "center",
    py: 0,
    fontSize: "12px",
  };
  
  const cellLinkStyle = {
    ...cellStyle,
    color: "#00A398",
    textDecoration: "underline",
    cursor: "pointer",
  };

function DocumentTableBody({filledRows}) {
  return (
    <>
        <TableBody>
              {filledRows.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  <TableCell sx={cellStyle}><VscFilePdf style={{color:"#FD5707", fontSize:"20px", display: rowIndex>0 ? "none" : ""}}/></TableCell>
                  <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
                    <Link to="/projects/info">{row.name || ""}</Link>
                  </TableCell>
                  <TableCell sx={cellStyle}>{row.category || ""}</TableCell>
                  <TableCell sx={cellStyle}>{row.uploadedOn || ""}</TableCell>
                  <TableCell sx={cellStyle}>{row.uploadedBy || ""}</TableCell>
                  <TableCell sx={cellStyle}>
                    { <MoreVertIcon sx={{ color: "#9F9F9F" }} />}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
    </>
  )
}

export default DocumentTableBody