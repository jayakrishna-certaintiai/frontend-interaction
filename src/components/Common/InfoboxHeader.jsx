import React, { useContext, useEffect, useState } from "react";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import LanIcon from "@mui/icons-material/Lan";
import { GoDownload } from "react-icons/go";
import AddIcon from "@mui/icons-material/Add";
import { Typography, Box, Button, Tooltip } from "@mui/material";
import ContactModal from "../Contacts/ContactModal";
import AddNoteModal from "../Projects/AddNoteModal";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import toast, { Toaster } from "react-hot-toast";

const theme = createTheme({
  components: {
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: "white",
          color: "black",
          border: "1px solid black",
        },
      },
    },
  },
});

const styles = {
  flexBox: {
    display: "flex",
    justifyContent: "space-between",
    overflowX: "auto",
  },
  paddingLeftBox: {
    p: 1,
  },
  companyTypography: {
    display: "flex",
    alignItems: "center",
    fontSize: "13px",
    textTransform: "capitalize",
  },
  appleSpan: {
    fontSize: "13px",
    color: "#00A398",
  },
  appleIncTypography: {
    display: "flex",
    alignItems: "center",
    fontSize: "22px",
    fontWeight: 600,
    whiteSpace: "nowrap",
  },
  lanIcon: {
    borderRadius: "50%",
    border: "1px solid black",
    padding: "5px",
    fontSize: "30px",
    cursor: "pointer",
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
    whiteSpace: "nowrap",
  },
  goDownloadIcon: {
    color: "white",
    borderRadius: "50%",
    backgroundColor: "#00A398",
    fontSize: "33px",
    padding: "5px",
    marginRight: "16px",
  },
  optionalIdentifierStyle: {
    color: "#FD5707",
    marginRight: "5px",
  },
};

function InfoboxHeader({ head, page, projectId, comId }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [noteModal, setNoteModal] = useState(false);
  const [clientsData, setClientsData] = useState(null);
  const handleModalClose = () => {
    setModalOpen(false);
  };

  const handleNoteModalClose = () => {
    setNoteModal(false);
  };

  const fetchCompanyData = async () => {
    try {
      const response1 = await axios.get(
        `${BaseURL}/api/v1/company/${localStorage.getItem(
          "userid"
        )}/get-company-list`
      );
      setClientsData(response1.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCompanyData();
  }, []);

  const addContact = async (contactInfo) => {
    const apiUrl = `${BaseURL}/api/v1/contacts/${localStorage.getItem(
      "userid"
    )}/${comId}/create-contact`;

    try {
      const response = await axios.post(apiUrl, contactInfo);
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const handleAddContact = async (contactInfo) => {
    toast.promise(addContact(contactInfo), {
      loading: "Adding New Contact...",
      success: (data) => {
        toast.success("Contact added successfully");
      },
      error: (error) => {
        toast.error(
          error.response?.data?.error?.message || "Failed to add contact."
        );
      },
    });
  };

  return (
    <>
      <Box sx={styles.flexBox}>
        <Box sx={styles.paddingLeftBox}>
          <Typography sx={styles.companyTypography}>
            {page} <ChevronRightIcon sx={{ fontSize: "17px" }} />
            <span style={styles.appleSpan}>{head}</span>
          </Typography>
          <Typography sx={styles.appleIncTypography}>
            {projectId && (
              <span style={styles.optionalIdentifierStyle}>{projectId} - </span>
            )}
            {head}
            <ThemeProvider theme={theme}>
              {page === "companies" && (
                <Tooltip title="Hierarchy">
                  <LanIcon sx={styles.lanIcon} />
                </Tooltip>
              )}

              {page === "companies" && (
                <Tooltip title="Portfolio">
                  <BusinessCenterIcon sx={styles.lanIcon} />
                </Tooltip>
              )}
            </ThemeProvider>
          </Typography>
        </Box>
        <Box sx={styles.buttonGroup}>
          {page === "projects" && (
            <Button variant="contained" sx={styles.buttonStyle}>
              Summary
            </Button>
          )}
          {page === "companies" && (
            <Button
              variant="contained"
              sx={styles.buttonStyle}
              onClick={() => setModalOpen(!modalOpen)}
            >
              <AddIcon /> New Contact
            </Button>
          )}
          <ContactModal
            open={modalOpen}
            handleClose={handleModalClose}
            onAddContact={handleAddContact}
            clients={clientsData}
          />
          {(page === "projects" || page === "companies") && (
            <Button
              variant="contained"
              sx={styles.buttonStyle}
              onClick={() => setNoteModal(!noteModal)}
            >
              <AddIcon /> New Note
            </Button>
          )}
          <AddNoteModal
            open={noteModal}
            handleClose={handleNoteModalClose}
            comId={comId}
          />
          {page === "contacts" && (
            <Button
              variant="contained"
              sx={styles.buttonStyle}
              // onClick={() => setNoteModal(!noteModal)}
            >
              <AddIcon /> New Activity
            </Button>
          )}
          {page === "reconciliations" && (
            <Button
              variant="contained"
              sx={styles.buttonStyle}
              // onClick={() => setNoteModal(!noteModal)}
            >
              <AddIcon /> New Interaction
            </Button>
          )}
          <GoDownload style={styles.goDownloadIcon} />
        </Box>
        <Toaster />
      </Box>
    </>
  );
}

export default InfoboxHeader;
