import React from "react";
import { TableBody, TableCell, TableRow } from "@mui/material";
import FormatDatetime, {
  formattedDateOnly,
} from "../../../utils/helper/FormatDatetime";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "center",
  px: 0.5,
  fontSize: "12px",
};

const cellLinkStyle = {
  ...cellStyle,
  color: "#00A398",
  textDecoration: "underline",
  cursor: "pointer",
};

function PanelTableBody({ filledRows }) {
  const rows =
    filledRows?.length > 10
      ? filledRows
      : Array.from({ length: 10 }, (_, index) => filledRows?.[index] || null);

  return (
    <>
      <TableBody>
        {rows?.map((row, rowIndex) => (
          <TableRow
            key={rowIndex}
            sx={{
              backgroundColor:
                row?.taskClassification === "Uncertain"
                  ? "rgba(253, 87, 7, 0.1)"
                  : "white",
            }}
          >
            <TableCell sx={cellStyle}>
              {formattedDateOnly(row?.taskDate) || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.projectId || ""}</TableCell>
            <TableCell
              sx={{
                ...cellStyle,
                textTransform: "capitalize",
                textAlign: "left",
              }}
            >
              {row?.taskDescription || ""}
            </TableCell>
            <TableCell sx={{ ...cellLinkStyle }}>
              {row?.employee || ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.taskClassification || ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.taskHourlyRate ? parseFloat(row?.taskHourlyRate)?.toFixed(2) : ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.taskEffort || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.taskTotalExpense
                ? parseFloat(row?.taskTotalExpense)?.toFixed(2)
                : ""}
            </TableCell>
            <TableCell sx={cellStyle}>
              {row?.RnDExpense ? parseFloat(row?.RnDExpense)?.toFixed(2) : ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.createdBy || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {FormatDatetime(row?.createdTime) || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.modifiedBy || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {FormatDatetime(row?.modifiedTime) || ""}
            </TableCell>
            <TableCell sx={cellStyle}>{row?.taskId || ""}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default PanelTableBody;
