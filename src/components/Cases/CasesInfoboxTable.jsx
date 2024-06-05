//////// Case Projects tab
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import { Link } from "react-router-dom";
import { formattedDate } from "../../utils/helper/FormatDatetime";
import ContactTableCell from "../Common/ContactTableCell";
import { CaseContext } from "../../context/CaseContext";
import MailLogo from "../../components/Cases/ContactTab/img/pc.png";
import PrimaryContactModal from "./ContactTab/PrimaryContactModal";
import AddDataModal from "./ContactTab/AddDataModal";
import CaseContactModal from "./ContactTab/CaseContactModal";
import MailLogo3 from "../../../src/components/Cases/ContactTab/img/nnn.png";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";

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
    pl: "20px"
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

function CaseInfoboxTable({ selectedCompanyId, comId }) {
  const { detailedCase, setDetailedCase } = React.useContext(CaseContext);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCase, setSelectedCase] = React.useState(null);
  const [currency, setCurrency] = useState('');
  const [currencySymbol, setCurrencySymbol] = useState('');

  const handleModalClose = () => {
    setModalOpen(false);
  };
  const fetchCurrency = async () => {
    try {
      const res = await axios.get(`${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/${detailedCase?.companyId}/get-currency`);
      const currency = res?.data?.data?.currency;
      setCurrency(currency);
      const symbol = res?.data?.data?.symbol;
      setCurrencySymbol(symbol);
    }
    catch (error) {
      console.error("Error fetching in currency", error);
    }
  };

  useEffect(() => {
    fetchCurrency();
  }, [detailedCase?.caseId]);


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
                  {detailedCase?.caseOwnerName}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.accountingYear ? detailedCase?.accountingYear : "2024"}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {formattedDate(detailedCase?.createdOn).split(" ")[0]}
                </TableCell>

              </TableRow>
            </TableBody>
          </Table>
          <Table sx={styles.tableStyle} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell sx={styles.tableHeadCell}>{`Total Efforts (${(("hrs")[0]).toUpperCase() + ("hrs").slice(1)})`}</TableCell>
                <TableCell sx={styles.tableHeadCell}>{`Total Cost (${currencySymbol} ${currency})`}</TableCell>
                <TableCell sx={styles.tableHeadCell}>{`Total R&D Efforts (${(("hrs")[0]).toUpperCase() + ("hrs").slice(1)})`}</TableCell>
                <TableCell sx={styles.tableHeadCell}>{`Total R&D Cost (${currencySymbol} ${currency})`}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={styles.tableRow}>
                <TableCell sx={styles.tableCell}>
                  {(detailedCase?.totalEfforts !== null && detailedCase?.totalEfforts !== undefined && detailedCase?.totalEfforts !== NaN) ? new Intl.NumberFormat('en-US').format(detailedCase?.totalEfforts) : ``}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.totalCosts !== null && currencySymbol}{" "}{detailedCase?.totalCosts !== null && detailedCase?.totalCosts !== undefined && detailedCase?.totalCosts !== NaN ? new Intl.NumberFormat('en-US').format(detailedCase?.totalCosts) : ``}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.totalRnDEfforts !== null && detailedCase?.totalRnDEfforts !== undefined && detailedCase?.totalRnDEfforts !== NaN ? new Intl.NumberFormat('en-US').format(detailedCase?.totalRnDEfforts) : ``}
                </TableCell>
                <TableCell sx={styles.tableCell}>
                  {detailedCase?.totalRnDCosts !== null && currencySymbol}{" "}{detailedCase?.totalRnDCosts !== null && detailedCase?.totalRnDCosts !== undefined && detailedCase?.totalRnDCosts !== NaN ? new Intl.NumberFormat('en-US').format(detailedCase?.totalRnDCosts) : ``}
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
