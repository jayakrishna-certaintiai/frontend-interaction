import React from "react";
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

function CompanyUsersTableBody({ filledRows }) {
  // const rows = Array.from(
  //   { length: 10 },
  //   (_, index) => filledRows?.[index] || null
  // );

  return (
    <>
      <TableBody>
        {filledRows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              {row?.firstName && row?.lastName
                ? row?.firstName + " " + row?.lastName
                : ""}
              F
            </TableCell>
            <TableCell sx={cellStyle}>{row?.title || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.description || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.status || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, textAlign: "left" }}>
              {row?.email || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.lastLogin || ""}</TableCell>
            <TableCell sx={cellStyle}>
              <MoreVertIcon sx={{ color: "#9F9F9F" }} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CompanyUsersTableBody;
