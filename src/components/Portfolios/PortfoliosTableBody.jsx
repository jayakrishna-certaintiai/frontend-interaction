import MoreVertIcon from "@mui/icons-material/MoreVert";
import { IconButton, TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 0,
  height:"40px"
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};


function PortfoliosTableBody({ data }) {
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <span>{row?.name || ""}</span>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.project || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>
              <span>{row?.company || ""}</span>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.createdOn || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>{row?.createdBy || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.rndExpense || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.id && (
                <IconButton>
                  <MoreVertIcon sx={{ color: "#9F9F9F" }} />
                </IconButton>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default PortfoliosTableBody;
