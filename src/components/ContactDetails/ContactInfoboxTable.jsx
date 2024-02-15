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
import { useNavigate } from "react-router-dom";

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

function ContactInfoboxTable({ data }) {

  const navigate = useNavigate();

  const handleCompanyClick = (companyId) => {
    navigate(`/clients/info?clientId=${encodeURIComponent(companyId)}`);
  };

  return (
    <>
      <Box sx={styles.boxStyle}>
        <TableContainer>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>Title</TableCell>
                <TableCell sx={styles.tableHeadCell}>Client</TableCell>
                <TableCell sx={styles.tableHeadCell}>Phone</TableCell>
                <TableCell sx={styles.tableHeadCell}>Email Address</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={styles.tableCell}>
                  {data?.employeeTitle}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  <span onClick={() => handleCompanyClick(data?.companyId)}>
                    {data?.companyName || ""}
                  </span>
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                  }}
                >
                  {data?.phone}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    textAlign:"left"
                  }}
                >
                  {data?.email}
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
