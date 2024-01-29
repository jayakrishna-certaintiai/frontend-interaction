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
import { Link, useNavigate } from "react-router-dom";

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
    textTransform: "capitalize",
  },
  iconStyle: {
    backgroundColor: "#FD5707",
    borderRadius: "50%",
    color: "white",
    fontSize: "13px",
    ml: 1,
  },
};

function ReconciliationInfoboxTable({ data }) {
  // console.log("data:", data);
  const navigate = useNavigate();

  const handleTimesheetClick = (timesheetId) => {
    navigate(
      `/timesheets/details?timesheetId=${encodeURIComponent(timesheetId)}`
    );
  };

  const handleProjectClick = (projectId) => {
    navigate(`/projects/info?projectId=${encodeURIComponent(projectId)}`);
  };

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
                <TableCell sx={styles.tableCell}>
                  {data?.[0]?.reconcileStatus}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#FD5707",
                  }}
                >
                  {data?.[0]?.timesheetUncertainHours}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {data?.[0]?.reconcileRevision}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  <span onClick={() => handleTimesheetClick(data?.[0]?.timesheetId)}>
                    {data?.[0]?.timesheetId}
                  </span>
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {data?.[0]?.timesheetMonth && data?.[0]?.timesheetYear
                    ? data?.[0]?.timesheetMonth?.substring(0, 3) +
                      " " +
                      data?.[0]?.timesheetYear
                    : ""}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  <span onClick={() => handleProjectClick(data?.[0]?.projectId)}>
                    {data?.[0]?.projectId}
                  </span>
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  {data?.[0]?.company || ""}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  {data?.[0]?.projectManager || ""}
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
