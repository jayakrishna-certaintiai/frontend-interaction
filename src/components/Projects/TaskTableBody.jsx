import React from "react";
import { TableBody, TableRow, TableCell, Tooltip } from "@mui/material";
import FormatDatetime, {
    formattedDateOnly,
} from "../../utils/helper/FormatDatetime";

const cellStyle = {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "center",
    py: 1.5,
    fontSize: "12px",
};

const cellLinkStyle = {
    ...cellStyle,
    color: "#00A398",
    textDecoration: "underline",
    cursor: "pointer",
};

function TaskTableBody({ filledRows, rowsPerPage }) {
    const rows = Array.from(
        { length: rowsPerPage || 10 },
        (_, index) => filledRows?.[index] || null
    );

    console.log("filledRows:", filledRows);
    console.log("rows:", rows);
    return (
        <>
            <TableBody>
                {rows?.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                        <TableCell sx={cellStyle}>
                            {formattedDateOnly(row?.taskDate) || ""}
                        </TableCell>
                        <TableCell sx={cellStyle}>
                            {row?.projectId ? (
                                <Tooltip title={row?.projectId?.length > 15 ? row?.projectId : ''}>
                                    <span>{row?.projectId?.length > 15 ? `${row?.projectId?.substring(0, 15)}...` : row?.projectId}</span>
                                </Tooltip>
                            ) : (
                                ""
                            )}
                        </TableCell>
                        <TableCell
                            sx={{
                                ...cellStyle,
                                textTransform: "capitalize",
                                textAlign: "left",
                            }}
                        >
                            {row?.taskDescription && row?.taskDescription.length > 20 ? (
                                <Tooltip title={row?.taskDescription}>
                                    <span>{row?.taskDescription.substring(0, 20)}...</span>
                                </Tooltip>
                            ) : (
                                row?.taskDescription || ""
                            )}
                        </TableCell>
                        {/* <TableCell sx={cellStyle}>{row?.rndClassification || ""}</TableCell> */}
                        <TableCell sx={cellStyle}>
                            {row?.taskHourlyRate
                                ? parseFloat(row?.taskHourlyRate)?.toFixed(2)
                                : ""}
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
                        <TableCell sx={cellStyle}>{row?.taskId || ""}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </>
    );
}

export default TaskTableBody;
