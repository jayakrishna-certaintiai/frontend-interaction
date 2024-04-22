import MoreVertIcon from "@mui/icons-material/MoreVert";
import { IconButton, TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import { formattedDate } from "../../utils/helper/FormatDatetime";
import { iconMapping } from "../../utils/icons/IconMapping";
import { getType } from "../../utils/helper/GetType";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";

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
  const isDownload = useHasAccessToFeature("F029", "P000000006");
  const handleDocumentDownload = (documentPath) => {
    fetch(`/api/v1/documents/${documentPath}/download`)
      .then((response) => {
        if (response.ok) {
          window.location.href = response.url;
        } else {
          console.error("Error downloading document:", response.statusText);
        }
      })
      .catch((error) => {
        console.error("Fetch error:", error);
      });
  };
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={cellStyle}>
              {getType(row?.documentName) &&
                iconMapping[getType(row?.documentName)?.toLowerCase()]}
            </TableCell>
            {isDownload ? (
              <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
                <a
                  // href={row?.documentPath}
                  // target="_blank"
                  // rel="noopener noreferrer"
                  onClick={() => handleDocumentDownload(row?.documentPath)}
                  style={{ color: "#00A398" }}
                >
                  <span>{row?.documentName || ""}</span>
                </a>
              </TableCell>
            ) : (
              <TableCell sx={{ ...cellStyle, textAlign: "left" }}>
                {row?.documentName || ""}
              </TableCell>
            )}
            <TableCell sx={cellStyle}>{row?.documentType || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.RnDScope || ""}</TableCell>
            <TableCell sx={cellStyle}>{row?.status || ""}</TableCell>
            <TableCell sx={cellStyle}>
              <span>{row?.relatedTo || ""}</span>
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.modifiedTime ? formattedDate(row?.modifiedTime) : ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.modifiedBy ? row?.modifiedBy : ""}
            </TableCell>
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
