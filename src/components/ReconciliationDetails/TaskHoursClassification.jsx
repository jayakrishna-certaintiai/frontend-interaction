import { Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import React from "react";

const headerCellStyle = {
    fontSize: "13px",
    borderRight: "1px solid #ddd",
    whiteSpace: "nowrap",
    py: 0.5,
    textAlign: "center",
  };
  
  const headerRowStyle = {
    backgroundColor: "rgba(64, 64, 64, 0.1)",
  };
  
  const cellStyle = {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "left",
    fontSize: "13px",
    py: 1,
  };

function TaskHoursClassification({columns}) {
  return (
    <>
      <Table>
        <TableHead>
          <TableRow sx={headerRowStyle}>
            {columns.map((column, index) => (
              <TableCell
                key={index}
                sx={{
                  ...headerCellStyle,
                  ...(index === 0 && { borderTopLeftRadius: "20px" }),
                  ...(index === columns.length - 1 && {
                    borderTopRightRadius: "20px",
                    borderRight: "none",
                  }),
                }}
              >
                {column}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell sx={{ ...cellStyle, borderLeft: "1px solid #ddd" }}>
              {1321 || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{285 || ""}</TableCell>
            <TableCell sx={cellStyle}>{"$1300" || ""}</TableCell>
            <TableCell sx={cellStyle}>{26 || ""}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </>
  );
}

export default TaskHoursClassification;
