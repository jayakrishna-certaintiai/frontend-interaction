/****************************************************Company_DetailsTable_Body*************************************************************************/
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import ContactTableCell from "../Common/ContactTableCell";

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

function CompanyDetailsTableBody({ filledRows }) {
  const rows =
    filledRows?.length > 10
      ? filledRows
      : Array.from({ length: 10 }, (_, index) => filledRows?.[index] || null);
  return (
    <>
      <TableBody>
        {console.log("rows : ",rows)}
        {rows?.map((row, rowIndex) => (
          <TableRow key={row.companyId}>
            {/* <TableCell sx={cellStyle}>{rowIndex + 1 || ""}</TableCell> */}
            <ContactTableCell
              id={row?.contactId}
              name={
                row?.firstName || row?.lastName
                  ? (row?.firstName && row.firstName) + " " + (row?.lastName ? row.lastName : "")
                  : ""
              } 
              nameLength={25}
            />
            <TableCell sx={cellStyle}>{row?.employeeTitle || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.phone || ""}</TableCell>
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

export default CompanyDetailsTableBody;
