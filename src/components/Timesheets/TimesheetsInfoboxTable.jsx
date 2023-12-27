import React from "react";
import {
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from "@mui/material";

const styles = {
  boxStyle: {
    p: 1, 
    borderTop: "1px solid #E4E4E4"
  },
  tableStyle: {
    minWidth: 650
  },
  tableHeadCell: {
    border: "none",
    paddingBottom: 0,
    fontWeight: 600,
    fontSize: "13px",
  },
  tableRow: {
    "&:last-child td, &:last-child th": { border: 0 }
  },
  tableCell: {
    fontSize: "13px"
  }
};

function TimesheetInfoboxTable({info}) {
  return (
    <>
        <Box sx={styles.boxStyle}>
        <TableContainer>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>Month</TableCell>
                <TableCell sx={styles.tableHeadCell}>Project</TableCell>
                <TableCell sx={styles.tableHeadCell}>Company</TableCell>
                <TableCell sx={styles.tableHeadCell}>Project Manager</TableCell>
                <TableCell sx={styles.tableHeadCell}>Uploaded On</TableCell>
                <TableCell sx={styles.tableHeadCell}>Uploaded By</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {info.map((row) => (
                <TableRow key={row.primaryContact} sx={styles.tableRow}>
                  <TableCell sx={styles.tableCell}>{row.month}</TableCell>
                  <TableCell sx={styles.tableCell}>{row.project}</TableCell>
                  <TableCell sx={styles.tableCell}>{row.company}</TableCell>
                  <TableCell sx={styles.tableCell}>{row.projectManager}</TableCell>
                  <TableCell sx={styles.tableCell}>{row.uploadedOn}</TableCell>
                  <TableCell sx={styles.tableCell}>{row.uploadedBy}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  )
}

export default TimesheetInfoboxTable