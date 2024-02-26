import MoreVertIcon from "@mui/icons-material/MoreVert";
import { IconButton, TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import { VscFilePdf } from "react-icons/vsc";
import { formattedDate } from "../../utils/helper/FormatDatetime";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  fontSize: "13px",
  py: 0,
  height: "40px",
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function DocumentsTableBody({ data }) {
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>
              {row?.documentId && (
                <VscFilePdf
                  style={{
                    color: "#FD5707",
                    fontSize: "20px",
                  }}
                />
              )}
            </TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <span>{row?.documentName || ""}</span>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.documentType || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.RnDScope || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.status || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>
              <span>{row?.relatedTo || ""}</span>
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.modifiedTime ? formattedDate(row?.modifiedTime) : ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.createdBy || "Raunak"}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.documentId && (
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

export default DocumentsTableBody;
