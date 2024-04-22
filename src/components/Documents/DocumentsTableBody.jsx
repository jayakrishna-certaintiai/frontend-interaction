import MoreVertIcon from "@mui/icons-material/MoreVert";
import { IconButton, TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
import { formattedDate } from "../../utils/helper/FormatDatetime";
import { iconMapping } from "../../utils/icons/IconMapping";
import { getType } from "../../utils/helper/GetType";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";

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

async function downloadFileFromAzureStorage(documentName) {
    try {
        // Make a GET request to your backend endpoint
        const response = await axios.get(`${BaseURL}/api/v1/documents/${localStorage.getItem("userid")}/${documentName}/download`, {
            responseType: 'blob', // Set the response type to 'blob' to handle binary data
        });
        // Create a URL for the blob
        const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
        // Create a link element to trigger the download
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = documentName;
        // Append the link to the body and trigger the download
        document.body.appendChild(link);
        link.click();
        // Clean up after the download is complete
        window.URL.revokeObjectURL(blobUrl);
        link.remove();
    } catch (error) {
        console.error('Error downloading file:', error.message);
    }
}

function DocumentsTableBody({ data }) {
  const isDownload = useHasAccessToFeature("F029", "P000000006");
  const handleDocumentDownload = async (documentName) => {
    // const res = await axios.get(`${BaseURL}/api/v1/documents/${localStorage.getItem("userid")}/${documentName}/download`);
    await downloadFileFromAzureStorage(documentName);
  }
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
                  onClick={() => handleDocumentDownload(row.documentName)}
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
