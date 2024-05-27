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
// import { formattedDate } from "../../utils/helper/FormatDatetime";
// import { CaseContext } from "../../context/CaseContext";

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

function SurveyInfoboxTable({ info, caseSurveyDetails }) {
    // const { caseSurveyDetails } = React.useContext(CaseContext);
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
                                <TableCell sx={styles.tableHeadCell}>Total Surveys Sent</TableCell>
                                <TableCell sx={styles.tableHeadCell}>Total Responses Received</TableCell>
                                <TableCell sx={styles.tableHeadCell}>Total Reminders Sent</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow sx={styles.tableRow}>
                                <TableCell sx={styles.tableCell}>
                                    {caseSurveyDetails?.totalSurveysSent ? caseSurveyDetails?.totalSurveysSent : "23"}
                                </TableCell>
                                <TableCell sx={styles.tableCell}>

                                    {caseSurveyDetails?.totalResponsesReceived ? caseSurveyDetails?.totalResponsesReceived : "13"}
                                </TableCell>
                                <TableCell sx={styles.tableCell}>
                                    {caseSurveyDetails?.totalRemindersSent ? caseSurveyDetails?.totalRemindersSent : "13"}
                                </TableCell>

                            </TableRow>
                        </TableBody>
                    </Table>
                    {/* <Table sx={styles.tableStyle} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell sx={styles.tableHeadCell}>Total Efforts</TableCell>
                                <TableCell sx={styles.tableHeadCell}>Total Cost</TableCell>
                                <TableCell sx={styles.tableHeadCell}>Total R&D Efforts</TableCell>
                                <TableCell sx={styles.tableHeadCell}>Total R&D Cost</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow sx={styles.tableRow}> */}
                    {/* <TableCell sx={styles.tableCell1}>
                  <ContactTableCell
                    id={caseSurveyDetails?.contactId}
                    name={`${caseSurveyDetails?.primaryContactName || ""}`}
                  />
                  {caseSurveyDetails?.primaryContactName ? (
                    <Box
                      sx={{
                        // display: "flex",
                        textAlign: "center",
                        cursor: "pointer",
                        // marginLeft: "20px",
                      }}
                    >
                      {caseSurveyDetails.contactName}
                      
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
                    formattedDate(caseSurveyDetails?.submissionDeadline).split(
                      " "
                    )[ 0 ]
                  }
                </TableCell> */}
                    {/* <TableCell sx={styles.tableCell}>
                                    {caseSurveyDetails?.totalEfforts ? caseSurveyDetails?.totalEfforts : "227618"}
                                </TableCell>
                                <TableCell sx={styles.tableCell}>
                                    ${caseSurveyDetails?.totalCosts ? caseSurveyDetails?.totalCosts : "75,112,884.00"}
                                </TableCell>
                                <TableCell sx={styles.tableCell}>
                                    {caseSurveyDetails?.totalRnDEfforts ? caseSurveyDetails?.totalRnDEfforts : "134646"}
                                </TableCell>
                                <TableCell sx={styles.tableCell}>
                                    ${caseSurveyDetails?.totalRnDCosts ? caseSurveyDetails?.totalCosts : "4,443,318.00"}
                                </TableCell> */}
                    {/* </TableRow>
                        </TableBody>
                    </Table> */}
                </TableContainer>
            </Box>
        </>
    );
}

export default SurveyInfoboxTable;
