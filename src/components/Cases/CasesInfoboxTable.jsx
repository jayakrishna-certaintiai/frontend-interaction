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
import { Link } from "react-router-dom";
import { formattedDate } from "../../utils/helper/FormatDatetime";
import ContactTableCell from "../Common/ContactTableCell";
import { CaseContext } from "../../context/CaseContext";
import MailLogo from "../../components/Cases/ContactTab/img/pc.png";
import PrimaryContactModal from "./ContactTab/PrimaryContactModal";
import AddDataModal from "./ContactTab/AddDataModal";
import CaseContactModal from "./ContactTab/CaseContactModal";
import MailLogo3 from "../../../src/components/Cases/ContactTab/img/nnn.png";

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
    paddingLeft: "0%",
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
  tableCell1: {
    pl: "0%",
    pt: "1.5px",
  },
  tableCell2: {
    fontSize: "13px",
    width: "17.5%",
    paddingLeft: "-10%",
    color: "#29B1A8",
    fontWeight: 400,
    pt: "2px",
  },
};

function CaseInfoboxTable({ info, row }) {
  const { detailedCase } = React.useContext(CaseContext);
  const [ modalOpen, setModalOpen ] = useState(false);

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
                <TableCell sx={styles.tableHeadCell}>Accounting Year </TableCell>
                <TableCell sx={styles.tableHeadCell}>Created on</TableCell>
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
                  {detailedCase?.accountingYear ? detailedCase?.accountingYear : "2024"}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {formattedDate(detailedCase?.createdOn).split(" ")[ 0 ]}
                </TableCell>

              </TableRow>
            </TableBody>
          </Table>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>Total Efforts</TableCell>
                <TableCell sx={styles.tableHeadCell}>Total Cost</TableCell>
                <TableCell sx={styles.tableHeadCell}>Total R&D Efforts</TableCell>
                <TableCell sx={styles.tableHeadCell}>Total R&D Cost</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                {/* <TableCell sx={styles.tableCell1}>
                  <ContactTableCell
                    id={detailedCase?.contactId}
                    name={`${detailedCase?.primaryContactName || ""}`}
                  />
                  {detailedCase?.primaryContactName ? (
                    <Box
                      sx={{
                        // display: "flex",
                        textAlign: "center",
                        cursor: "pointer",
                        // marginLeft: "20px",
                      }}
                    >
                      {detailedCase.contactName}
                      
                    </Box>
                  ) : (
                    // </Link>
                    <>
                      <PrimaryContactModal
                        open={modalOpen}
                        handleClose={handleModalClose}
                      />
                    </>
                  )}
                </TableCell>
                <TableCell sx={styles.tableCell2}>
                  {
                    formattedDate(detailedCase?.submissionDeadline).split(
                      " "
                    )[ 0 ]
                  }
                </TableCell> */}
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.totalEfforts ? new Intl.NumberFormat('en-US').format(detailedCase?.totalEfforts) : `${new Intl.NumberFormat('en-US').format(227618)}`}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.totalCosts ? new Intl.NumberFormat('en-US').format(detailedCase?.totalCosts) : `${new Intl.NumberFormat('en-US').format(75112884.00)}`}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.totalRnDEfforts ? new Intl.NumberFormat('en-US').format(detailedCase?.totalRnDEfforts) : `${new Intl.NumberFormat('en-US').format(134646)}`}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.totalRnDCosts ? new Intl.NumberFormat('en-US').format(detailedCase?.totalCosts) : `${new Intl.NumberFormat('en-US').format(4443318.00)}`}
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
