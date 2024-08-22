import { TableBody, TableCell, TableRow } from '@mui/material'
import React, { useEffect } from 'react'
import FormatDatetime from '../../utils/helper/FormatDatetime'
import CompanyTableCell from './CompanyTableCell'

const styles = {
    cellStyle: {
        whiteSpace: "nowrap",
        borderRight: "1px solid #ddd",
        textAlign: "left",
        fontSize: "13px",
        py: 1.5,
    }
}

const EmployeeTableBody = ({ data, page }) => {
    return (
        <>
            <TableBody>
                {data?.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                        <TableCell sx={{ ...styles.cellStyle, color: "#00A398" }}>{row?.sheetId}</TableCell>
                        <TableCell sx={{ ...styles.cellStyle, color: "#00A398" }}>{row?.sheetName}</TableCell>
                        <CompanyTableCell id={row?.companyId} name={row?.companyName} />
                        <TableCell sx={{ ...styles.cellStyle }}>{row?.sheetType}</TableCell>
                        <TableCell sx={{ ...styles.cellStyle, color: "#FD5707" }}>{row?.uploadedBy}</TableCell>
                        <TableCell sx={{ ...styles.cellStyle }}>{row?.uploadedOn}</TableCell>
                        <TableCell sx={{ ...styles.cellStyle, color: "#FD5707" }}>{row?.status}</TableCell>
                        <TableCell sx={{ ...styles.cellStyle }}>{row?.notes}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </>
    )
}

export default EmployeeTableBody