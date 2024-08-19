import { TableBody, TableCell, TableRow } from '@mui/material'
import React, { useEffect } from 'react'
import FormatDatetime from '../../utils/helper/FormatDatetime'
// import TimesheetTableCell from './TimesheetTableCell'

const styles = {
  cellStyle: {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "left",
    fontSize: "13px",
    py: 1,
  }
}

const CommonTableBody = ({ data, currentPage, itemsPerPage, page }) => {
  return (
    <>
      <TableBody>
     
        <></>
        {data?.map(( row, rowIndex ) => (
          <TableRow key={rowIndex}>
         

            <TableCell sx={{ ...styles.cellStyle }}>{row?.sheetId}</TableCell>
            <TableCell sx={{ ...styles.cellStyle,color: "#00A398", }}>{row?.sheetName}</TableCell>
            <TableCell sx={{ ...styles.cellStyle }}>{row?.uploadedBy}</TableCell>
            <TableCell sx={{ ...styles.cellStyle }}>{ FormatDatetime(row?.uploadedOn)}</TableCell>
            <TableCell sx={{ ...styles.cellStyle }}>{row?.status}</TableCell>
            <TableCell sx={{ ...styles.cellStyle }}>{row?.Note}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  )
}

export default CommonTableBody