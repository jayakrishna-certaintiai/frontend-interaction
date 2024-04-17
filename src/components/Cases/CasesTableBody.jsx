import { Box, TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import FormatDatetime from "../../utils/helper/FormatDatetime";
import CompanyTableCell from "../Common/CompanyTableCell";
import TimesheetTableCell from "../Common/TimesheetTableCell";
import CasesTableCell from "../Common/CasesTableCell";
import ContactTableCell from "../Common/ContactTableCell";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 1,
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function CasesTableBody({ data, currentPage, itemsPerPage }) {
  const navigate = useNavigate();
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            {console.log(row.created_on)}
            <CasesTableCell name={row?.caseCode}
              id={row?.caseCode} />
            <TableCell sx={cellStyle}>
              {row?.status ? "Active" : "Inactive"}
            </TableCell>
            <TableCell sx={cellStyle}>{row.caseType || ""}</TableCell>
            {/* <TableCell sx={cellStyle}>
              <div style={{ ...cellLinkStyle, marginRight: "none" }} onClick={() => {
                navigate("")
              }}>
                {`${row?.companyName}` || ""}</div>
              <div style={{ textDecoration: "none" }}>{row?.countryName}</div>
            </TableCell> */}
            <CompanyTableCell id={row.companyId} name={`${row?.companyName} , ${row?.countryName.charAt(0).toUpperCase() + row?.countryName.slice(1)}`} />
            {/* <TableCell sx={cellStyle}>
              <div style={{ ...cellLinkStyle, marginRight: "none" }}>
                {row?.firstName + " " + row?.lastName || ""}</div>
              <div style={{ textDecoration: "none" }}>{row?.caseRoleName}</div>
            </TableCell> */}
            <ContactTableCell id={row.contactId} name={`${row?.firstName + " " + row?.lastName || ""} , ${row?.caseRoleName}`} />
            {/* <TableCell sx={cellStyle}>{row?.firstName + " " + row?.lastName || ""} - {row?.caseRoleName}</TableCell> */}
            {/* <CompanyTableCell id={row?.companyId} name={row?.caseRoleName} /> */}
            <TableCell sx={cellStyle}>{row?.email || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>

            </TableCell>
            <TableCell sx={cellStyle}>{FormatDatetime(row?.sysModTime).split(" ")[ 0 ]
            }</TableCell>
            {/* <CompanyTableCell id={row?.companyId} name={row?.caseRoleName
} /> */}
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CasesTableBody;
