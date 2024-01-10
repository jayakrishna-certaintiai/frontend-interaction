import React,{useState} from "react";
import { GoDownload, GoUpload } from "react-icons/go";
import { Typography, Box, Button } from "@mui/material";
// import ConstructionIcon from "@mui/icons-material/Construction";
import ModalForm from "./ModalForm";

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
    fontSize: "15px",
  },
  appleSpan: {
    fontSize: "15px",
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

function TimesheetInfoboxHeader({ head, data }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Box sx={styles.flexBox}>
        <Box sx={styles.paddingLeftBox}>
          <Typography sx={styles.companyTypography}>
            Companies &gt; Apple Inc. &gt; PR-000000049 &gt;
            <span style={styles.appleSpan}>TS_Oct23</span>
          </Typography>
          <Typography sx={styles.appleIncTypography}>{head}</Typography>
        </Box>
        <Box sx={styles.buttonGroup}>
          {/* <Button
            variant="contained"
            sx={{
              ...styles.buttonStyle,
              backgroundColor: "#FD5707",
              "&:hover": {
                backgroundColor: "#FD5707",
              },
            }}
          >
            <ConstructionIcon /> Open Reconciliation
          </Button> */}
          <Button variant="contained" sx={styles.buttonStyle} onClick={openModal}>
            <GoUpload style={{ fontSize: "20px" }} /> Reupload
          </Button>
          <ModalForm open={isModalOpen} handleClose={handleModalClose} type={"reupload"} data={data}/>
          <GoDownload style={styles.goDownloadIcon} />
        </Box>
      </Box>
    </>
  );
}

export default TimesheetInfoboxHeader;
