import MoreVertIcon from "@mui/icons-material/MoreVert";
import { IconButton, TableBody, TableCell, TableRow } from "@mui/material";
import React from "react";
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

function PortfoliosTableBody({ data }) {
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "left" }}>
              <span>{row?.name || ""}</span>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.projects || ""}</TableCell>
            <TableCell sx={cellLinkStyle}>
              <span>{row?.client || ""}</span>
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.createdOn ? formattedDate(row?.createdOn) : ""}
            </TableCell>
            <TableCell sx={cellLinkStyle}>{row?.createdBy || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.RnDExpenseCumulative || ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.name && (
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
