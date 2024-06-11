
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

const styles = {
    boxStyle: {
        p: 0.5,
        // borderTop: "1px solid #E4E4E4",
    },
    tableStyle: {
        minWidth: 100,
    },
    tableHeadCell: {
        border: "none",
        paddingTop: "0%",
        fontWeight: 600,
        fontSize: "13px",
        textAlign: "right",
        marginTop: "0.0rem",
    },
    tableRow: {
        "&:last-child td, &:last-child th": { border: 0 },
    },
    tableCell: {
        fontSize: "13px",
        color: "#29B1A8",
        fontWeight: 400,
        pt: "2px",
        textAlign: "center",
        paddingBottom: 0
    },
};

function SummaryInfoboxTable({ summaryDetails }) {
    const [modalOpen, setModalOpen] = useState(false);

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
                                <TableCell sx={{ ...styles.tableHeadCell }}>Created By</TableCell>
                                <TableCell sx={{ ...styles.tableHeadCell }}>Created Time</TableCell>
                                <TableCell sx={{ ...styles.tableHeadCell }}></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow sx={styles.tableRow}>
                                <TableCell sx={styles.tableCell}>
                                    {summaryDetails?.generatedBy}
                                </TableCell>
                                <TableCell sx={styles.tableCell}>

                                    {summaryDetails?.editedBy}
                                </TableCell>
                                <TableCell sx={styles.tableCell}>
                                    {summaryDetails?.technicalSummary}
                                </TableCell>

                            </TableRow>
                        </TableBody>
                    </Table>

                </TableContainer>
            </Box>
        </>
    );
}

export default SummaryInfoboxTable;