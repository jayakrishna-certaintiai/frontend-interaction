import React from "react";
import { TableBody, TableCell, TableRow } from "@mui/material";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  px: 0.5,
  fontSize: "14px",
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function PanelTableBody({ filledRows }) {
  return (
    <>
      <TableBody>
        {filledRows.map((row, rowIndex) => (
          <TableRow key={rowIndex} sx={{backgroundColor: rowIndex===2 ? "rgba(253, 87, 7, 0.1)" : "white"}}>
            <TableCell sx={cellStyle}>{row.taskDate || ""}</TableCell>
            <TableCell sx={{ cellStyle }}>{row.taskID || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.taskDesc || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle }}>
              {row.employee || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row.rndClassification || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.hourlyRate || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.taskEffort || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.totalExpense || ""}</TableCell>
            <TableCell sx={cellStyle}>{row.rndExpense || ""}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default PanelTableBody;
