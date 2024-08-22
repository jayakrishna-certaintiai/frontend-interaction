import { TableBody, TableCell, TableRow } from '@mui/material'
import React from 'react'
import FormatDatetime from '../../utils/helper/FormatDatetime'
import CompanyTableCell from './CompanyTableCell'

const styles = {
  cellStyle: {
    whiteSpace: "nowrap",
    borderRight: "1px solid #ddd",
    textAlign: "left",
    fontSize: "13px",
    py: 1,
  }
}

const CommonTableBody = ({ data }) => {
  return (
    <>
      <TableBody>
        {data?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <TableCell sx={{ ...styles.cellStyle }}>{row?.sheetId || ""}</TableCell>
            <TableCell sx={{ ...styles.cellStyle, color: "#00A398" }}>
              {row?.sheetName ? (
                <a 
                  href={row?.sheetUrl || "#"} // URL to the file
                  // download={row?.sheetName} // Name of the file to be downloaded
                  style={{ textDecoration: 'underline', color: "#00A398" }}
                >
                  {row?.sheetName}
                </a>
              ) : ""}
            </TableCell>
            <CompanyTableCell id={row?.companyId} name={row?.companyName || ""} />
            <TableCell sx={{ ...styles.cellStyle }}>{row?.uploadedBy || ""}</TableCell>
            <TableCell sx={{ ...styles.cellStyle }}>{FormatDatetime(row?.uploadedOn) || ""}</TableCell>
            <TableCell sx={{ ...styles.cellStyle }}>{row?.status || ""}</TableCell>
            <TableCell sx={{ ...styles.cellStyle }}>{row?.note || ""}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  )
}

export default CommonTableBody
