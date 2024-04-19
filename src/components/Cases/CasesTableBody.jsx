import { Box, SvgIcon, TableBody, TableCell, TableRow, Tooltip } from "@mui/material";
import React from "react";
import CompanyTableCell from "../Common/CompanyTableCell";
import CasesTableCell from "../Common/CasesTableCell";
import ContactTableCell from "../Common/ContactTableCell";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 1,
};

function CasesTableBody({ data }) {
  const handleInfoBoxHover = () => {
    console.log("Infor Box Tax Details informations");
  }
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <CasesTableCell name={row?.caseCode} id={row?.caseId} />
            <TableCell sx={cellStyle}>
              {row?.status ? "Active" : "Inactive"}
            </TableCell>
            <TableCell sx={cellStyle}>{row.caseType || ""} <span>
              <Tooltip title="Details about Tax claims">
                <InfoOutlinedIcon
                  fontSize="small"
                  sx={{ mb: "-5px", color: "grey", cursor: "pointer" }}
                  onMouseOver={handleInfoBoxHover}
                />
              </Tooltip>
            </span></TableCell>
            <CompanyTableCell id={row.companyId} name={`${row?.companyName} , ${row?.countryName.charAt(0).toUpperCase() + row?.countryName.slice(1)}`} />
            <ContactTableCell id={row.contactId} name={`${row?.contactName || ""} , ${row?.caseRoleName}`} />
            <TableCell sx={cellStyle}>{row?.email || ""}</TableCell>
            <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>{row?.caseOwnerName}</TableCell>
            <TableCell sx={cellStyle}>{row.createdOn}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CasesTableBody;
