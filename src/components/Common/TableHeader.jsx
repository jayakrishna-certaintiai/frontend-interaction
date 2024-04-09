import React from "react";
import { TableCell, TableHead, TableRow, Checkbox } from "@mui/material";

const headerCellStyle = {
  fontSize: "13px",
  // fontWeight: 600,
  borderRight: "1px solid #ddd",
  whiteSpace: "nowrap",
  py:1,
  textAlign:"center",
};

const headerCheckboxStyle = {
  color: "#00A398",
  "&.Mui-checked": { color: "#00A398" },
};

const headerRowStyle = {
  backgroundColor: "rgba(64, 64, 64, 0.1)",
};

function TableHeader({ tableData, page }) {
  return (
    <>
      <TableHead>
        <TableRow sx={headerRowStyle}>
          {/* <TableCell sx={{...headerCellStyle, textAlign: page==="activity" ? "left" : "center"}}> */}
            {/* <Checkbox sx={headerCheckboxStyle} /> */}
            {/* Sl. No. */}
          {/* </TableCell> */}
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

export default TableHeader;
