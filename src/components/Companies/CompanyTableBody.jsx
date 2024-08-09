import { TableBody, TableCell, TableRow, Tooltip } from "@mui/material";
import React, { useState, useEffect } from 'react'
import { Switch } from '@mui/material';
import { Link } from "react-router-dom";
import CompanyTableCell from "../Common/CompanyTableCell";
import { Authorization_header } from "../../utils/helper/Constant";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";

const cellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "left",
  fontSize: "13px",
  py: 0,
};

const currencyCellStyle = {
  whiteSpace: "nowrap",
  borderRight: "1px solid #ddd",
  textAlign: "right",
  fontSize: "13px",
  py: 0,
  color: "#FD5707"
}

const cellLinkStyle = {
  ...cellStyle,
  textAlign: "right",
  color: "#00A398"
};

function CompanyTableBody({ filledRows }) {
  const [toggleStates, setToggleStates] = useState({});
  // const [interactionIds, setInteractionIds] = useState([]);
  // const [interactionPurpose, setInteractionPurpose] = useState(null);

  // const handleSendInteractionsClick = (val) => {
  //   setInteractionIds([]);
  //   if (interactionPurpose === 'interactions') {
  //     setInteractionIds(true);
  //   }
  //   setInteractionPurpose("interactions");
  // };

  function formatCurrency(amount, locale, currency) {
    // Create a new Intl.NumberFormat instance
    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    });

    // Format the amount
    let formattedAmount = formatter.format(amount);

    // Remove only alphabetic characters from the formatted string
    formattedAmount = formattedAmount.replace(/[a-zA-Z]/g, '').trim();

    return formattedAmount;
  }

  useEffect(() => {
    const initialToggleStates = {};
    filledRows.forEach(row => {
      initialToggleStates[row?.companyId] = row?.autoSendInteractions === 1;
      // initialToggleStates[row?.companyId] = row?.autoSendInteractions === 0;
    });
    setToggleStates(initialToggleStates);
  }, [filledRows]);

  const handleToggleChange = (companyId, toggle) => async (event) => {
    const newState = event.target.checked;

    setToggleStates((prevStates) => ({
      ...prevStates,
      [companyId]: newState,
    }));

    const querryData = {
      toggle: newState ? "1" : "0",
    };

    try {
      const res = await axios.post(
        `${BaseURL}/api/v1/company/${companyId}/${newState ? "1" : "0"}/toggle-auto-interactions`,
        querryData,
        Authorization_header()
      );
    } catch (error) {
      console.error("Error sending interactions:", error);
    }
  };
  return (
    <>
      <TableBody>
        {filledRows?.map((row, rowIndex) => (
          <TableRow key={rowIndex}>
            <CompanyTableCell id={row?.companyId} name={row?.companyName} />
            <TableCell sx={{ ...cellStyle, color: "#FD5707" }}>{row?.companyIdentifier || ""}</TableCell>
            <TableCell sx={{ ...cellLinkStyle, textAlign: "center" }}>
              <Link to="/projects">
                <span style={{ color: "#00A398", textDecoration: "underline", cursor: "pointer" }}>{row?.projectsCount || ""}</span>
              </Link>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.billingCountry || ""}</TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.totalProjectCost ? formatCurrency(row?.totalProjectCost, 'en-US', row?.currency || "USD") : ""}
            </TableCell>
            <TableCell sx={currencyCellStyle}>
              {row?.totalRnDCost ? formatCurrency(row?.totalRnDCost, 'en-US', row?.currency || "USD") : ""}
            </TableCell>

            <TableCell sx={cellStyle}>
              <Link to="/employees/info">{row?.primaryContact || ""}</Link>
            </TableCell>
            <TableCell sx={cellStyle}>{row?.phone || ""}</TableCell>
            <TableCell sx={cellStyle}>
              {row?.email || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
}

export default CompanyTableBody;
