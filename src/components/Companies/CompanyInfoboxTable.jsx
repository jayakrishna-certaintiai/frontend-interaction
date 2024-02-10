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
  },
};

function CompanyInfoboxTable({ info }) {
  return (
    <>
      <Box sx={styles.boxStyle}>
        <TableContainer>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>Client ID</TableCell>
                <TableCell sx={styles.tableHeadCell}>Primary Contact</TableCell>
                <TableCell sx={styles.tableHeadCell}>Projects</TableCell>
                <TableCell sx={styles.tableHeadCell}>Type</TableCell>
                <TableCell sx={styles.tableHeadCell}>Industry</TableCell>
                <TableCell sx={styles.tableHeadCell}>Contacts</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={styles.tableCell}>{info?.companyIdentifier}</TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.primaryContact}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.projectsCount}
                </TableCell>
                <TableCell sx={styles.tableCell}>{info?.companyType}</TableCell>
                <TableCell sx={styles.tableCell}>{info?.industry}</TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.portfoliosCount}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default CompanyInfoboxTable;
