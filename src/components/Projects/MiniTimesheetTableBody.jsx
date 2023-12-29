import React from 'react'
import { Link } from "react-router-dom";
import { TableBody, TableRow, TableCell } from "@mui/material";
import { GoUpload } from 'react-icons/go';

const cellStyle = {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "center",
    py: 0.5,
    fontSize: "12px",
    color:"#404040"
  };
  
  const cellLinkStyle = {
    ...cellStyle,
    color: "#00A398",
    textDecoration: "underline",
    cursor: "pointer",
  };

function MiniTimesheetTableBody({filledRows}) {
  return (
    <>
        <TableBody>
              {filledRows.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {/* <TableCell sx={cellStyle}>{rowIndex+1 || ""}</TableCell> */}
                  <TableCell sx={cellStyle}>
                    <Link to="/projects/info">{row.month || ""}</Link>
                  </TableCell>
                  <TableCell sx={{...cellStyle, color:(row.status==="Pending") ? "#FD5707" : "#404040"}}>{row.status || ""}</TableCell>
                  <TableCell sx={{ ...cellLinkStyle }}>{row.timesheet || ""}</TableCell>
                  <TableCell sx={cellStyle}>{row.uploadedOn || ""}</TableCell>
                  <TableCell sx={cellStyle}>{row.uploads || ""}</TableCell>
                  <TableCell sx={cellStyle}>
                    {row.rndHours || ""}
                  </TableCell>
                  <TableCell sx={cellStyle}>{row.rndExpense || ""}</TableCell>
                  <TableCell sx={{...cellStyle, color:(row.uncertainHrs!=="0") ? "#FD5707" : "#404040", textDecoration: (row.uncertainHrs!=="0") ? "underline" : "none"}}>{row.uncertainHrs || ""}</TableCell>
                  <TableCell sx={{...cellStyle, color:(row.reconciledHrs!=="0") ? "#00A398" : "#404040", textDecoration: (row.reconciledHrs!=="0") ? "underline" : "none"}}>{row.reconciledHrs || ""}</TableCell>
                  <TableCell sx={cellStyle}>
                    <GoUpload sx={{ color: "#9F9F9F" }} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
    </>
  )
}

export default MiniTimesheetTableBody