import MoreVertIcon from "@mui/icons-material/MoreVert";
import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import ContactTableCell from "../Common/ContactTableCell";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  py: 1.5,
  fontSize: "12px",
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function CaseContactDetails({ filledRows }) {
  const rows =
    filledRows?.length > 10
      ? filledRows
      : Array.from({ length: 10 }, (_, index) => filledRows?.[index] || null);
  return (
    <>
      <TableBody>
        {rows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>{rowIndex + 1 || ""}</TableCell>
            <ContactTableCell
              id={row?.contactId}
              name={
                row?.firstName && row?.lastName
                  ? row?.firstName + " " + row?.lastName
                  : ""
              }
            />
            <TableCell sx={cellStyle}>{row?.email || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.title || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, textAlign: "left" }}>
              {row?.role || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, textAlign: "left" }}>
              {row?.phone || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, textAlign: "left" }}>
              {row?.association || ""}
            </TableCell>
            <TableCell sx={{ ...cellStyle, textAlign: "left" }}>
              {row?.email || ""}
            </TableCell>
            {/* <TableCell sx={cellStyle}>
              <MoreVertIcon sx={{ color: "#9F9F9F" }} />
            </TableCell> */}
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CaseContactDetails;
