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
import { Padding } from "@mui/icons-material";

const styles = {
  boxStyle: {
    p: 0,
    borderTop: "1px solid #E4E4E4",
  },
  tableStyle: {
    minWidth: 650,
    p: 0,
    mt: -1,
    // mb: -1
  },
  tableStyle1: {
    minWidth: 650,
    p: 0,
    // mt: -3,
  },
  tableHeadCell: {
    border: "none",
    paddingBottom: 0,
    fontWeight: 600,
    fontSize: "13px",
    textAlign: "left",
    padding: "12px 16px",
  },
  tableHeadCell2: {
    border: "none",
    paddingBottom: 0,
    fontWeight: 600,
    fontSize: "13px",
    textAlign: "left",
    padding: "10px 5px",
  },
  tableRow: {
    "&:last-child td, &:last-child th": { border: 0 },
  },
  tableCell: {
    fontSize: "13px",
    paddingTop: "1px",
    paddingLeft: "7px"
  },
  tableCell1: {
    fontSize: "13px",
    color: "#00A398",
    paddingTop: "1px",
    paddingBottom: "-10px",
  },
  tableCell2: {
    fontSize: "13px",
    color: "#FD5707",
    paddingTop: "1px",
  },
};

function CompanyInfoboxTable({ info }) {
  return (
    <>
      <Box sx={styles.boxStyle}>
        <TableContainer>
          <Table sx={{ ...styles.tableStyle, paddingLeft: -10 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>Accounts ID</TableCell>
                <TableCell sx={styles.tableHeadCell}>Primary Contact</TableCell>
                <TableCell sx={styles.tableHeadCell}>No. of Projects</TableCell>
                <TableCell sx={styles.tableHeadCell}>Fiscal Year</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={styles.tableCell1}>{info?.companyIdentifier}</TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.primaryContact}
                </TableCell>
                <TableCell sx={styles.tableCell2}>
                  {info?.totalProjects}
                </TableCell>
                <TableCell sx={styles.tableCell2}>
                  {info?.fiscalYear ? `FY ${+(info?.fiscalYear) - 1}-${info?.fiscalYear.slice(-2)}` : ""}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <Table sx={{ ...styles.tableStyle1, paddingLeft: "10px" }} aria-label="simple table">
            {/* <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell2}>QRE FTE Expense</TableCell>
                <TableCell sx={styles.tableHeadCell2}>QRE Subcon Expense</TableCell>
                <TableCell sx={styles.tableHeadCell2}>QRE Total Expense</TableCell>
                <TableCell sx={styles.tableHeadCell2}>Industry</TableCell>
              </TableRow>
            </TableHead> */}
            {/* <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={styles.tableCell1}>{info?.fteCost}</TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.subConCost}
                </TableCell>
                <TableCell sx={styles.tableCell2}>
                  {info?.totalProjectCost}
                </TableCell>
                <TableCell sx={styles.tableCell}>{info?.industry}</TableCell>
              </TableRow>
            </TableBody> */}
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default CompanyInfoboxTable;
