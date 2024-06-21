import ChevronRightIcon from "@mui/icons-material/ChevronRight";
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
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import ContactTableCell from "../Common/ContactTableCell";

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
  },
  iconStyle: {
    backgroundColor: "#FD5707",
    borderRadius: "50%",
    color: "white",
    fontSize: "13px",
    ml: 1,
  },
  cellLinkStyle: {
    fontSize: "13px",
    whiteSpace: "nowrap",
    color: "#00A398",
    textDecoration: "underline",
    cursor: "pointer",
  },
};

function ProjectsInfoboxTable({ info, onSelectedChange }) {
  const handleClick = (tab) => {
    onSelectedChange(tab);
  };
  return (
    <>
      <Box sx={styles.boxStyle}>
        <TableContainer>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>
                  Total hours
                </TableCell>
                <TableCell sx={styles.tableHeadCell}>
                  R&D Potential(%)
                </TableCell>
                <TableCell sx={styles.tableHeadCell}>
                  Total Cost
                </TableCell>
                <TableCell sx={styles.tableHeadCell}>
                  R&D Expense
                </TableCell>
                {/* {useHasAccessToFeature("F018", "P000000003") ? (
                  <TableCell
                    sx={{
                      ...styles.tableHeadCell,
                      color: "#FD5707",
                      display: "flex",
                      alignItems: "center",
                      cursor: "pointer",
                    }}
                    onClick={() => handleClick("Timesheets")}
                  >
                    Uncertain Hours <ChevronRightIcon sx={styles.iconStyle} />
                  </TableCell>
                ) : (
                  <TableCell sx={styles.tableHeadCell}>
                    Uncertain Hours
                  </TableCell>
                )} */}
                <TableCell sx={styles.tableHeadCell}>Client</TableCell>
                <TableCell sx={styles.tableHeadCell}>Project Manager</TableCell>
                <TableCell sx={styles.tableHeadCell}>Accounting Year</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={styles.tableCell}>
                  {`${info?.totalEfforts?.toLocaleString('en-US')|| ""}`}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {info?.rndPotential?.toLocaleString('en-US') || ""}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {`${info?.totalCosts?.toLocaleString('en-US')|| ""}`}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {`${info?.totalRnDCosts?.toLocaleString('en-US')|| ""}` }
                </TableCell>
                {/* <TableCell sx={styles.tableCell}>
                  {info?.RnDExpenseCumulative
                    ? `$` + Number(info?.RnDExpenseCumulative)?.toLocaleString()
                    : ""}
                </TableCell>
                {useHasAccessToFeature("F018", "P000000003") ? (
                  <TableCell
                    sx={{
                      ...styles.tableCell,
                      color: "#FD5707",
                      textDecoration: "underline",
                      cursor: "pointer",
                    }}
                  >
                    {info?.uncertainHoursCumulative}
                  </TableCell>
                ) : (
                  <TableCell sx={styles.tableCell}>
                    {info?.uncertainHoursCumulative}
                  </TableCell>
                )} */}
                <TableCell sx={styles.tableCell}>{info?.companyName}</TableCell>
                <ContactTableCell
                  id={info?.projectManagerId }
                  name={
                    info?.projectManager
                  }
                />
                <TableCell sx={styles.tableCell}>
                  {info?.accountingYear}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}

export default ProjectsInfoboxTable;
