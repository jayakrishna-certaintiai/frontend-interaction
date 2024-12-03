import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import EditableInput from "../../Common/EditableInput";
import axios from "axios";
import { BaseURL } from "../../../constants/Baseurl";
import { Authorization_header } from "../../../utils/helper/Constant";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import NonEditableInput from "../../Common/NonEditableInput";

const styles = {
  flexBox: {
    display: "flex",
    flexDirection: "column",
    borderBottom: "1px solid #E4E4E4",
    px: 2,
  },
  flexBoxItem: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 2,
    mt: 2,
  },
  textStyle: {
    fontWeight: 600,
    mt: 1,
    mb: 1,
  },
  expandMoreIcon: {
    borderRadius: "50%",
    fontSize: "15px",
    backgroundColor: "#404040",
    color: "white",
    mr: 1,
    transition: "transform 0.3s ease",
  },
};

function BasicDetails({ data }) {
  const [Contacts, setContacts] = useState([]);
  const [Portfolios, setPortfolios] = useState([]);
  const [visibility, setVisibility] = useState(false);

  const toggleVisibility = () => {
    setVisibility((prevVisibility) => !prevVisibility);
  };



  return (
    <Box sx={styles.flexBox}>
      <Typography sx={styles.textStyle} onClick={toggleVisibility}>
        <ExpandMoreIcon
          sx={{
            ...styles.expandMoreIcon,
            transform: visibility ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
        Details
      </Typography>
      {visibility && (
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Box sx={styles.flexBoxItem}>
            <NonEditableInput
              label="Project ID"
              value={data.projectCode}
              disabled={true}
            />
            <NonEditableInput
              label="Project Name"
              value={data.projectName}
              disabled={true}
            />
            <NonEditableInput
              label="Account"
              value={data.companyName}
              disabled={true}
            />
          </Box>
          <Box sx={styles.flexBoxItem}>
            <NonEditableInput
              label="Fiscal Year"
              value={data.fiscalYear}
              disabled={true}
            />
            <NonEditableInput
              label="Survey Status"
              value={data.surveyStatus}
              disabled={true}
            />
            <NonEditableInput
              label="ProjectIdentifier"
              value={data.projectIdentifier}
              disabled={true}
            />
          </Box>
        </Box>
      )}
    </Box>
  );
}

export default BasicDetails;
