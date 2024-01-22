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
    borderTop: "1px solid #E4E4E4",
  },
  tableStyle: {
    minWidth: 650,
  },
  tableHeadCell: {
    border: "none",
    paddingBottom: 0,
    fontWeight: 600,
    fontSize: "13px",
    whiteSpace: "nowrap",
  },
  tableRow: {
    "&:last-child td, &:last-child th": { border: 0 },
  },
  tableCell: {
    fontSize: "13px",
    whiteSpace: "nowrap",
  },
  iconStyle: {
    backgroundColor: "#FD5707",
    borderRadius: "50%",
    color: "white",
    fontSize: "13px",
    ml: 1,
  },
};

function ReconciliationInfoboxTable() {
  return (
    <>
      <Box sx={styles.boxStyle}>
        <TableContainer>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>Status</TableCell>
                <TableCell
                  sx={{
                    ...styles.tableHeadCell,
                    color: "#FD5707",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  Uncertain Hours
                </TableCell>
                <TableCell sx={styles.tableHeadCell}>Revision</TableCell>
                <TableCell sx={styles.tableHeadCell}>Timesheet</TableCell>
                <TableCell sx={styles.tableHeadCell}>Month</TableCell>
                <TableCell sx={styles.tableHeadCell}>Project</TableCell>
                <TableCell sx={styles.tableHeadCell}>Company</TableCell>
                <TableCell sx={styles.tableHeadCell}>Project Manager</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={styles.tableCell}>Open</TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#FD5707",
                  }}
                >
                  26
                </TableCell>
                <TableCell sx={styles.tableCell}>0</TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  TS_Oct23
                </TableCell>
                <TableCell sx={styles.tableCell}>October 2023</TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  Project 1
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  Apple Inc.
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  Ezra Carpenter
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default ReconciliationInfoboxTable;
