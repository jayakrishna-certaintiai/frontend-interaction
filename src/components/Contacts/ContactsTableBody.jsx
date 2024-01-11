import React from 'react'
import { Link } from "react-router-dom";
import { TableBody, TableCell, TableRow } from "@mui/material";
import MoreVertIcon from '@mui/icons-material/MoreVert';

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize:"13px",
  py:1
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function ContactsTableBody({data,  currentPage, itemsPerPage }) {
  return (
    <>
        <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>{(currentPage - 1) * itemsPerPage + rowIndex + 1|| ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <Link to="/contacts/info">{(row?.firstName && row?.lastName) ? row.firstName + " " + row.lastName : ""}</Link>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.title || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.role || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row?.companyId || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>
              {row?.phone || ""}
            </TableCell>
            <TableCell sx={cellLinkStyle}>{row.email || ""}</TableCell>
            {<TableCell sx={cellStyle}>{row?.companyId || ""}</TableCell>}
            <TableCell sx={cellStyle}>{row?.companyId && <MoreVertIcon sx={{color:"#9F9F9F"}}/>}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  )
}

export default ContactsTableBody