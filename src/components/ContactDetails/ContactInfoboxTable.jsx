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
  },
  tableRow: {
    "&:last-child td, &:last-child th": { border: 0 },
  },
  tableCell: {
    fontSize: "13px",
    width: "25%",
  },
};

function ContactInfoboxTable() {
  return (
    <>
      <Box sx={styles.boxStyle}>
        <TableContainer>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>Title</TableCell>
                <TableCell sx={styles.tableHeadCell}>Company</TableCell>
                <TableCell sx={styles.tableHeadCell}>Phone</TableCell>
                <TableCell sx={styles.tableHeadCell}>Email Address</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={styles.tableCell}>Finance Head</TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                  }}
                >
                  Apple Inc.
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                  }}
                >
                  (336) 222-7000
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                  }}
                >
                  adam.smith@apple.com
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default ContactInfoboxTable;
