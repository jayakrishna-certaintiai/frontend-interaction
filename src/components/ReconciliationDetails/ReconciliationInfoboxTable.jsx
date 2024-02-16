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
  const navigate = useNavigate();

  const handleTimesheetClick = (timesheetId) => {
    navigate(
      `/timesheets/details?timesheetId=${encodeURIComponent(timesheetId)}`
    );
  };

  const handleProjectClick = (projectId) => {
    navigate(`/projects/info?projectId=${encodeURIComponent(projectId)}`);
  };

  const handleContactClick = (contactId) => {
    navigate(`/contacts/info?contactId=${encodeURIComponent(contactId)}`);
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
                <TableCell sx={styles.tableHeadCell}>Client</TableCell>
                <TableCell sx={styles.tableHeadCell}>Project Manager</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={styles.tableCell}>
                  {data?.reconcileStatus}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#FD5707",
                  }}
                >
                  {data?.uncertainHours}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {data?.reconcileRevision}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  <span onClick={() => handleTimesheetClick(data?.timesheetId)}>
                    {data?.timesheetId}
                  </span>
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {data?.timesheetMonth && data?.timesheetYear
                    ? data?.timesheetMonth?.substring(0, 3) +
                      "/" +
                      data?.timesheetYear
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
                  <span onClick={() => handleProjectClick(data?.projectId)}>
                    {data?.projectId}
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
                  {data?.companyName || ""}
                </TableCell>
                <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  <span
                    onClick={() => handleContactClick(data?.contactId)}
                  >
                    {data?.firstName && data?.lastName
                      ? data?.firstName + " " + data?.lastName
                      : ""}
                  </span>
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
