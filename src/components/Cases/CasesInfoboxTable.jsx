import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { formattedDate } from "../../utils/helper/FormatDatetime";
import ContactTableCell from "../Common/ContactTableCell";
import { CaseContext } from "../../context/CaseContext";
import MailLogo from "../../components/Cases/ContactTab/img/pc.png";
import PrimaryContactModal from "./ContactTab/PrimaryContactModal";
import AddDataModal from "./ContactTab/AddDataModal";
import CaseContactModal from "./ContactTab/CaseContactModal";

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

function CaseInfoboxTable({ info, row }) {
  const { detailedCase } = React.useContext(CaseContext);
  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleModalClose = () => {
    setModalOpen(false);
  };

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
                  {formattedDate(detailedCase?.createdOn).split(" ")[0]}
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
                  {/* <ContactTableCell
                    id={detailedCase?.contactId}
                    name={`${detailedCase?.primaryContactName}`}
                  />
                  {detailedCase?.primaryContactName &&
                  detailedCase?.contactId ? (
                    <ContactTableCell
                      id={detailedCase?.contactId}
                      name={`${
                        detailedCase?.primaryContactName +
                        " " +
                        detailedCase?.primaryContactName
                      }`}
                    /> */}
                  {/* <ContactTableCell
                    id={row?.contactId}
                    name={`${row?.contactName || ""}`}
                  /> */}
                  {detailedCase?.primaryContactName ? (
                    // <Link to={`/ContactTableCell/${row?.contactId}`}>
                    //   {row?.contactName || ""}
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        color: "#29B1A8",
                        textDecoration: "underline",
                        cursor: "pointer",
                      }}
                    >
                      {detailedCase.primaryContactName}
                      <img src={MailLogo} alt="Mail Logo" height="23rem" />
                    </Box>
                  ) : (
                    <>
                      <Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            color: "#FD5707",
                            fontWeight: 600,
                            textDecoration: "underline",
                          }}
                          onClick={() => setModalOpen(!modalOpen)}
                        >
                          <p style={{ marginRight: "-0.5rem" }}>
                            No Primary Contact available
                            <CaseContactModal
                              open={modalOpen}
                              handleClose={handleModalClose}
                            />
                          </p>
                          <PrimaryContactModal
                            open={modalOpen}
                            handleClose={handleModalClose}
                          />
                        </Box>
                      </Box>
                    </>
                  )}
                </TableCell>
                <TableCell sx={styles.tableCell2}>
                  {
                    formattedDate(detailedCase?.submissionDeadline).split(
                      " "
                    )[0]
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

export default CaseInfoboxTable;
