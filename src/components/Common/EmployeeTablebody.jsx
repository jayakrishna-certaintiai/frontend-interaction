import { TableBody, TableCell, TableRow } from '@mui/material'
import React from 'react'

const styles = {
    cellStyle: {
        whiteSpace: "nowrap",
        borderRight: "1px solid #ddd",
        textAlign: "left",
        fontSize: "13px",
        py: 1,
    }
}

const EmployeeTableBody = ({ data }) => {
    return (
        <>
            <TableBody>
                {console.log("data :", data)
                }
                {data?.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                        {console.log("row data", row)}
                        <TableCell sx={{ ...styles.cellStyle }}>{row?.sheetID}</TableCell>
                        <TableCell sx={{ ...styles.cellStyle }}>{row?.sheetName}</TableCell>
                        <TableCell sx={{ ...styles.cellStyle }}>{row?.relatedTo}</TableCell>
                        <TableCell sx={{ ...styles.cellStyle }}>{row?.UploadedBy}</TableCell>
                        <TableCell sx={{ ...styles.cellStyle }}>{row?.UploadedOn}</TableCell>
                        <TableCell sx={{ ...styles.cellStyle }}>{row?.Status}</TableCell>
                        <TableCell sx={{ ...styles.cellStyle }}>{row?.Note}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </>
    )
}

export default EmployeeTableBody