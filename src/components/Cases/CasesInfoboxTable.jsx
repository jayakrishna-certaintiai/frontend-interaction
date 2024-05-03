import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import { formattedDate } from "../../utils/helper/FormatDatetime";
import CompanyTableCell from "../Common/CompanyTableCell";
import { CaseContext } from "../../context/CaseContext";

const styles = {
  boxStyle: {
    p: 0.5,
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
    width: "17.5%",
  },
};

function TimesheetInfoboxTable({ info }) {
  const { detailedCase } = React.useContext(CaseContext);
  return (
    <>
      <Box sx={styles.boxStyle}>
        <TableContainer>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>Case Type</TableCell>
                <TableCell sx={styles.tableHeadCell}>Case Owner</TableCell>
                <TableCell sx={styles.tableHeadCell}>Created on</TableCell>
                <TableCell sx={styles.tableHeadCell}>
                  Submission Deadline
                </TableCell>
                <TableCell sx={styles.tableHeadCell}>Primary Contact</TableCell>
                <TableCell sx={styles.tableHeadCell}>Accounting Year</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.caseType}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {/* <CompanyTableCell
                  id={info?.companyId}
                  name={info?.companyName}
                /> */}
                  {detailedCase?.caseOwnerName}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {formattedDate(detailedCase?.createdOn).split(" ")[0]}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {
                    formattedDate(detailedCase?.submissionDeadline).split(
                      " "
                    )[0]
                  }
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.primaryContactName}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.accountingYear}
                </TableCell>
                {/* <TableCell
                  sx={{
                    ...styles.tableCell,
                    color: "#00A398",
                    textDecoration: "underline",
                    cursor: "pointer",
                  }}
                >
                  <Link to="/contacts/info">{info?.uploadedBy}</Link>
                </TableCell> */}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default TimesheetInfoboxTable;
