import React from "react";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import LanIcon from "@mui/icons-material/Lan";
import { GoDownload } from "react-icons/go";
import AddIcon from "@mui/icons-material/Add";
import { Typography, Box, Button } from "@mui/material";

const styles = {
  flexBox: {
    display: "flex",
    justifyContent: "space-between",
  },
  paddingLeftBox: {
    p: 1,
  },
  companyTypography: {
    display: "flex",
    alignItems: "center",
    fontSize: "13px",
  },
  appleSpan: {
    fontSize: "13px",
    color: "#00A398",
  },
  appleIncTypography: {
    display: "flex",
    alignItems: "center",
    fontSize: "25px",
    fontWeight: 600,
  },
  lanIcon: {
    borderRadius: "50%",
    border: "1px solid black",
    padding: "5px",
    fontSize: "30px",
    ml: 2,
    "&:hover": {
      color: "#FD5707",
      border: "1px solid #FD5707",
    },
  },
  buttonGroup: {
    display: "flex",
    alignItems: "center",
    mt: -3,
    p: 1,
  },
  buttonStyle: {
    textTransform: "capitalize",
    borderRadius: "20px",
    backgroundColor: "#00A398",
    mr: 2,
    "&:hover": {
      backgroundColor: "#00A398",
    },
  },
  goDownloadIcon: {
    color: "white",
    borderRadius: "50%",
    backgroundColor: "#00A398",
    fontSize: "33px",
    padding: "5px",
    marginRight: "16px",
  },
};

function InfoboxHeader({head,page}) {
  return (
    <>
      <Box sx={styles.flexBox}>
        <Box sx={styles.paddingLeftBox}>
          <Typography sx={styles.companyTypography}>
            Companies <ChevronRightIcon sx={{ fontSize: "17px" }} />
            <span style={styles.appleSpan}>Apple</span>
          </Typography>
          <Typography sx={styles.appleIncTypography}>
            {head}
            {page==="companies" && <LanIcon sx={styles.lanIcon} />}
          </Typography>
        </Box>
        <Box sx={styles.buttonGroup}>
          {page==="projects" && <Button variant="contained" sx={styles.buttonStyle}>
            Summary
          </Button>}
          <Button variant="contained" sx={styles.buttonStyle}>
            <AddIcon /> New Contact
          </Button>
          <Button variant="contained" sx={styles.buttonStyle}>
            <AddIcon /> New Note
          </Button>
          <GoDownload style={styles.goDownloadIcon} />
        </Box>
      </Box>
    </>
  );
}

export default InfoboxHeader;
