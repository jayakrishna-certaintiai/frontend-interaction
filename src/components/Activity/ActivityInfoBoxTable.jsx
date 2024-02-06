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
import moment from "moment";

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
    width: "16%",
  },
};

function ActivityInfoboxTable({ data }) {
  return (
    <>
      <Box sx={styles.boxStyle}>
        <TableContainer>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>Activity</TableCell>
                <TableCell sx={styles.tableHeadCell}>Related To</TableCell>
                <TableCell sx={styles.tableHeadCell}>Project</TableCell>
                <TableCell sx={styles.tableHeadCell}>Company</TableCell>
                <TableCell sx={styles.tableHeadCell}>Started On</TableCell>
                <TableCell sx={styles.tableHeadCell}>Started By</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  {data?.interactionSubject}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  {data?.relatedTo || ""}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                  }}
                >
                  {data?.project}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                  }}
                >
                  {data?.companyId}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {moment(data?.createdTime)?.format("DD/MM/YYYY HH:mm:ss")}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {moment(data?.createdBy)?.format("DD/MM/YYYY HH:mm:ss")}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default ActivityInfoboxTable;
