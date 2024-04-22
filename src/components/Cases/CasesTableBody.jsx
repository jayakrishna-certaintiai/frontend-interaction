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
              <Tooltip title="R&D Claims Cases in Certainti.Ai  process a streamlined platform to assist businesses in preparing their R&D claims effectively. You can now easily compile and organize the necessary documentation and information required for your R&D claims in a simple process, guiding you. This ensures that your R&D claims are thorough and well-supported, increasing your chances of qualifying for valuable tax credits and other financial incentives offered by the government. Certainti.Ai  empowers businesses to maximize their potential benefits from R&D investments while minimizing the administrative burden of claim preparation.">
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
