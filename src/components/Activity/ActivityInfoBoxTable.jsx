import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
} from "@mui/material";
import React from "react";
import { getDateWithTime } from "../../utils/helper/UpdateTimeDifference";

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
                {/* <TableCell sx={styles.tableHeadCell}>Activity ID</TableCell> */}
                <TableCell sx={styles.tableHeadCell}>Activity Type</TableCell>
                <TableCell sx={styles.tableHeadCell}>Related To</TableCell>
                {/* <TableCell sx={styles.tableHeadCell}>Relation ID</TableCell> */}
                <TableCell sx={styles.tableHeadCell}>Started On</TableCell>
                <TableCell sx={styles.tableHeadCell}>Started By</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                {/* <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  <Tooltip title={data?.interactionID}>
                    <span>
                      {data?.interactionID.substring(0, 12)}
                      {data?.interactionID.length > 12 && "..."}
                    </span>
                  </Tooltip>
                </TableCell> */}
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                  }}
                >
                  {data?.interactionActivityType}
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
                {/* <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                  }}
                >
                  {data?.relationId}
                </TableCell> */}
                <TableCell sx={styles.tableCell}>
                  {getDateWithTime(data?.createdTime)}
                </TableCell>
                <TableCell sx={styles.tableCell}>{data?.createdBy}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default ActivityInfoboxTable;
