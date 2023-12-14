import React, { useState } from "react";
import UpdationDetails from "../Common/UpdationDetails";
import { Box, InputBase, InputLabel, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const styles = {
  mainBox: {
    borderTop: "1px solid #E4E4E4",
    p: 1,
  },
  typography: {
    mt: 1,
    fontWeight: "600",
  },
  flexBox: {
    mt: 1,
    display: "flex",
    flexDirection: "column",
  },
  flexBoxItem: {
    display: "flex",
    justifyContent: "space-between",
    mt: 1,
    gap: 2,
  },
  label: {
    color: "#404040",
    fontSize: "14px",
  },
  inputBase: {
    borderRadius: "20px",
    height: "40px",
    border: "1px solid #E4E4E4",
    pl: 1,
    mb: 1,
  },
  additionalDetailsBox: {
    border: "1px solid #E4E4E4",
    p: 1,
    display: "flex",
    flexDirection: "column",
  },
  additionalDetailsTypography: {
    display: "flex",
    alignItems: "center",
    mb: 1,
    cursor: "pointer",
    fontWeight:600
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

function Details() {
  const [detailsVisible, setDetailsVisible] = useState(false);

  return (
    <>
      <Box sx={styles.mainBox}>
        <UpdationDetails />
        <Typography sx={styles.typography}>Basic</Typography>
        <Box sx={styles.flexBox}>
          <Box sx={styles.flexBoxItem}>
            <Box>
              <InputLabel sx={styles.label}>Project Name</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Project ID</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Source Project ID</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
          <Box sx={styles.flexBoxItem}>
            <Box>
              <InputLabel sx={styles.label}>Company</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Project Manager</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Status</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
          <Box sx={styles.flexBoxItem}>
            <Box>
              <InputLabel sx={styles.label}>Start Date</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>End Date</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Accounting Year</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={styles.additionalDetailsBox}>
        <Typography
          sx={styles.additionalDetailsTypography}
          onClick={() => setDetailsVisible(!detailsVisible)}
        >
          <ExpandMoreIcon
            sx={{
              ...styles.expandMoreIcon,
              transform: detailsVisible ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
          Additional Details
        </Typography>
        {detailsVisible && (
          <Box>
            <InputLabel sx={styles.label}>Description</InputLabel>
            <InputBase
              type="text"
              sx={{ ...styles.inputBase, borderRadius: "15px", width: "100%" }}
            />
            <InputLabel sx={styles.label}>Nature of the project</InputLabel>
            <InputBase
              type="text"
              sx={{ ...styles.inputBase, borderRadius: "15px", width: "100%" }}
            />
            <InputLabel sx={styles.label}>Technologies to be used</InputLabel>
            <InputBase
              type="text"
              sx={{ ...styles.inputBase, borderRadius: "15px", width: "100%" }}
            />
            <InputLabel sx={styles.label}>Accomplishment Criteria</InputLabel>
            <InputBase
              type="text"
              sx={{ ...styles.inputBase, borderRadius: "15px", width: "100%" }}
            />
          </Box>
        )}
      </Box>
    </>
  );
}

export default Details;
