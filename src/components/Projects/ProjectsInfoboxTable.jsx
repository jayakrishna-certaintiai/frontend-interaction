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
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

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
    fontSize: "10px",
    whiteSpace: "nowrap"
  },
  tableRow: {
    "&:last-child td, &:last-child th": { border: 0 }
  },
  tableCell: {
    fontSize: "10px",
    whiteSpace: "nowrap"
  },
  iconStyle: {
    backgroundColor: "#FD5707",
    borderRadius: "50%",
    color: "white",
    fontSize:"13px", 
    ml: 1
  },
};

function ProjectsInfoboxTable({ info }) {
  return (
    <>
      <Box sx={styles.boxStyle}>
        <TableContainer>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>R&D Hours Cumulated</TableCell>
                <TableCell sx={styles.tableHeadCell}>R&D Expenses Cumulated</TableCell>
                <TableCell sx={{...styles.tableHeadCell, color:"#FD5707", display:"flex", alignItems:"center"}}>Uncertain Hours <ChevronRightIcon sx={styles.iconStyle} /></TableCell>
                <TableCell sx={styles.tableHeadCell}>Company</TableCell>
                <TableCell sx={styles.tableHeadCell}>Project Manager</TableCell>
                <TableCell sx={styles.tableHeadCell}>Accounting Year</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {info.map((row) => (
                <TableRow key={row.primaryContact} sx={styles.tableRow}>
                  <TableCell sx={styles.tableCell}>{row.rndHours}</TableCell>
                  <TableCell sx={styles.tableCell}>{row.rndExpense}</TableCell>
                  <TableCell sx={{...styles.tableCell, color:"#FD5707", textDecoration:"underline"}}>{row.uncertainHours}</TableCell>
                  <TableCell sx={styles.tableCell}>{row.company}</TableCell>
                  <TableCell sx={styles.tableCell}>{row.projectManager}</TableCell>
                  <TableCell sx={styles.tableCell}>{row.accountingYear}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default ProjectsInfoboxTable;
