import React from 'react'
import { Link } from "react-router-dom";
import { TableBody, TableCell, TableRow } from "@mui/material";
import MoreVertIcon from '@mui/icons-material/MoreVert';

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

function ContactsTableBody({ filledRows }) {
  return (
    <>
        <TableBody>
        {filledRows.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell style={cellStyle}>{row.id || ""}</TableCell>
            <TableCell style={{ ...cellLinkStyle, textAlign: "left" }}>
              <Link to="/contacts">{row.name || ""}</Link>
            </TableCell>
            <TableCell style={cellStyle}>{row.title || ""}</TableCell>
            <TableCell style={cellStyle}>{row.role || ""}</TableCell>
            <TableCell style={cellLinkStyle}>{row.company || ""}</TableCell>
            <TableCell style={cellLinkStyle}>
              {row.phone || ""}
            </TableCell>
            <TableCell style={cellLinkStyle}>{row.emailAddress || ""}</TableCell>
            <TableCell style={cellStyle}>{row.rndExpense || ""}</TableCell>
            <TableCell style={cellStyle}>{row.id && <MoreVertIcon sx={{color:"#9F9F9F"}}/>}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  )
}

export default ContactsTableBody