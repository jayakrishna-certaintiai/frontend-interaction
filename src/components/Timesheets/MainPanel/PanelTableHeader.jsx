import React from "react";
import { TableCell, TableHead, TableRow } from "@mui/material";

const headerCellStyle = {
  fontSize: "14px",
  fontWeight: 600,
  borderRight: "1px solid #ddd",
  whiteSpace: "nowrap",
  px:1
};

const headerRowStyle = {
  backgroundColor: "rgba(64, 64, 64, 0.1)",
};

function PanelTableHeader({ tableData }) {
  return (
    <>
      <TableHead>
        <TableRow sx={headerRowStyle}>
          {tableData.columns.map((column, index) => (
            <TableCell
              key={index}
              sx={{
                ...headerCellStyle,
                textAlign: index === 0 ? "left" : "center",
              }}
            >
              {column}
            </TableCell>
          ))}
        </TableRow>
      </TableHead>
    </>
  );
}

export default PanelTableHeader;
