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

function ContactsTableBody({data }) {
  return (
    <>
        <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell style={cellStyle}>{rowIndex+1 || ""}</TableCell>
            <TableCell style={{ ...cellLinkStyle, textAlign: "left" }}>
              <Link to="/contacts">{row?.firstName + " " + row?.lastName || ""}</Link>
            </TableCell>
            <TableCell style={cellStyle}>{row?.title || ""}</TableCell>
            <TableCell style={cellStyle}>{row?.role || ""}</TableCell>
            <TableCell style={cellLinkStyle}>{row?.companyId || ""}</TableCell>
            <TableCell style={cellLinkStyle}>
              {row?.phone || ""}
            </TableCell>
            <TableCell style={cellLinkStyle}>{row.email || ""}</TableCell>
            <TableCell style={cellStyle}>{"$ 25000" || ""}</TableCell>
            <TableCell style={cellStyle}>{row?.companyId && <MoreVertIcon sx={{color:"#9F9F9F"}}/>}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  )
}

export default ContactsTableBody