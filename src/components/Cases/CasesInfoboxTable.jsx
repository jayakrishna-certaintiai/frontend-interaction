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
import MailLogo from "../../components/Cases/MainPanel/img/pc.png";
import MailLogo2 from "../../components/Cases/MainPanel/img/npc.png";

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
  tableHeadCell2: {
    border: "none",
    paddingBottom: 0,
    fontWeight: 600,
    fontSize: "13px",
    paddingLeft: "30%",
    marginRight: "15%",
  },
  tableRow: {
    "&:last-child td, &:last-child th": { border: 0 },
  },
  tableCell: {
    fontSize: "13px",
    width: "17.5%",
    color: "#29B1A8",
    fontWeight: 400,
    pt: "2px",
  },
  tableCell2: {
    fontSize: "13px",
    width: "17.5%",
    paddingLeft: "30%",
    color: "#29B1A8",
    fontWeight: 400,
    pt: "2px",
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
                <TableCell sx={styles.tableHeadCell}>Fiscal Year </TableCell>
                <TableCell sx={styles.tableHeadCell}>Assessment Year</TableCell>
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
                  {formattedDate(detailedCase?.createdOn).split(" ")[ 0 ]}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.fiscalYear}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.assessmentYear}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>Primary Contact</TableCell>
                <TableCell sx={styles.tableHeadCell2}>
                  Submission Deadline
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.primaryContactName ? (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        color: "#29B1A8",
                      }}
                    >
                      {detailedCase.primaryContactName}
                      <img src={MailLogo} alt="Mail Logo" height="23rem" />
                    </Box>
                  ) : (
                    <>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          color: "#FD5707",
                          fontWeight: 600,
                        }}
                      >
                        <p style={{ marginRight: "0.5rem" }}>
                          No Primary Contact available
                        </p>

                        <img
                          src={MailLogo2}
                          alt="Mail Logo"
                          height="23rem"
                          paddingTop="26px"
                          paddingBottom="0"
                        />
                      </Box>
                    </>
                  )}
                </TableCell>
                {/* <TableCell sx={styles.image}>
                  <img
                    src={MailLogo}
                    alt="Mail Logo"
                    height="30rem"
                    paddingRight="10%"
                  />
                </TableCell> */}
                <TableCell sx={styles.tableCell2}>
                  {
                    formattedDate(detailedCase?.submissionDeadline).split(
                      " "
                    )[ 0 ]
                  }
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default TimesheetInfoboxTable;
