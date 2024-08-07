import AddIcon from "@mui/icons-material/Add";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Box, Button, Tooltip, Typography } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { GoDownload } from "react-icons/go";
import { BaseURL } from "../../constants/Baseurl";
import { PortfolioContext } from "../../context/PortfolioContext";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";
import ContactModal from "../Contacts/ContactModal";
import AddNoteModal from "../Projects/AddNoteModal";
import { useNavigate } from "react-router-dom";
import NewInteractionModal from "./NewInteractionModal";
import { Authorization_header } from "../../utils/helper/Constant";
// import NewInteractionModal from "../Activity/NewInteractionModal";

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

function InfoboxHeader({
  head,
  page,
  projectId,
  comId,
  fetchCompanyContacts,
  downloadPermission = true,
  data,
  relatedTo,
  relationName,
  relationId,
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [noteModal, setNoteModal] = useState(false);
  const [interactionModal, setInteractionModal] = useState(false);
  const [clientsData, setClientsData] = useState(null);
  const { portfolioFilters, setPortfolioFilters, setIsPortfolioFilterApplied } =
    useContext(PortfolioContext);
  const navigate = useNavigate();

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const handleNoteModalClose = () => {
    setNoteModal(false);
  };

  const handleInteractionModalClose = () => {
    setInteractionModal(false);
  };

  const handleTriggerAi = async () => {
    try {
      let api;
      if (page === "projects") {
        console.log("Triggered AI for projects page, projectId :", projectId);
        api = `${BaseURL}/api/v1/projects/${projectId}/trigger-ai`;
        
      } else if (page === "companies") {
        console.log("Triggered AI for companies page companyId :", comId);
        api = `${BaseURL}/api/v1/company/${comId}/trigger-ai`;
        
      }
      const response = await axios.post(api,{}, Authorization_header());
      console.log(response);
      toast.success("API triggered successfully");
    } catch (err) {
      console.error(JSON.stringify(err));
      toast.error("Error in Triggering AI");
    }
  }

  const fetchCompanyData = async () => {
    try {
      const response1 = await axios.get(
        `${BaseURL}/api/v1/company/${localStorage.getItem(
          "userid"
        )}/get-company-list`, Authorization_header()
      );
      setClientsData(response1.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchCompanyData();
  }, [localStorage?.getItem("keys")]);

  const addContact = async (contactInfo) => {
    const apiUrl = `${BaseURL}/api/v1/contacts/${localStorage.getItem(
      "userid"
    )}/${comId}/create-contact`;

    try {
      const response = await axios.post(apiUrl, contactInfo, Authorization_header());
      return response.data;
    } catch (error) {
      throw error;
    }
  };

  const handleAddContact = async (contactInfo) => {
    toast
      .promise(addContact(contactInfo), {
        loading: "Adding New Employee...",
        success: (data) => data?.message || "Employee added successfully",
        error: (error) =>
          error.response?.data?.error?.message || "Failed to add Employee.",
      })
      .then(() => {
        fetchCompanyContacts();
      })
      .catch((error) => {
        console.error("Employee addition failed:", error);
      });
  };

  const RedirectToPortfolio = async (val) => {
    setPortfolioFilters({
      ...portfolioFilters,
      companyId: [val?.companyId],
      company: val?.companyName,
    });
    setIsPortfolioFilterApplied(true);
    navigate(`/portfolios`);
  };

  return (
    <>
      <Box sx={styles.flexBox}>
        <Box sx={styles.paddingLeftBox}>
          <Typography sx={styles.companyTypography}>
            {page === "companies" ? "Clients" : page}{" "}
            <ChevronRightIcon sx={{ fontSize: "17px" }} />
            <span style={styles.appleSpan}>{head}</span>
          </Typography>
          <Typography sx={styles.appleIncTypography}>
            {projectId && (
              <span style={styles.optionalIdentifierStyle}>{projectId} - </span>
            )}
            {head}
            {/* <ThemeProvider theme={theme}>

              {page === "companies" && (
                <Tooltip
                  title="Portfolio"
                  onClick={() => RedirectToPortfolio(data)}
                >
                  <BusinessCenterIcon sx={styles.lanIcon} />
                </Tooltip>
              )}
            </ThemeProvider> */}
          </Typography>
        </Box>
        <Box sx={styles.buttonGroup}>
          {/* {page === "projects" && (
            <Button variant="contained" sx={styles.buttonStyle}>
              Summary
            </Button>
          )} */}
          {useHasAccessToFeature("F033", "P000000007") &&
            page === "companies" && (
              <Button
                variant="contained"
                sx={styles.buttonStyle}
                onClick={() => setModalOpen(!modalOpen)}
              >
                <AddIcon /> New Employee
              </Button>
            )}
          {/* {useHasAccessToFeature("F033", "P000000007") &&
            (page === "companies" || page === "projects") && (
              <Button
                variant="contained"
                sx={styles.buttonStyle}
                onClick={() => {
                  console.log("Ai triggered");

                  // handleTriggerAi();
                }}
              >
                Trigger AI
              </Button>
            )} */}
          <ContactModal
            open={modalOpen}
            handleClose={handleModalClose}
            onAddContact={handleAddContact}
            clients={clientsData}
          />
          {useHasAccessToFeature("F023", "P000000007") &&
            page === "reconciliations" && (
              <Button
                variant="contained"
                sx={styles.buttonStyle}
                onClick={() => setInteractionModal(!interactionModal)}
              >
                <AddIcon /> New Interaction
              </Button>
            )}
          <NewInteractionModal
            open={interactionModal}
            handleClose={handleInteractionModalClose}
            relatedTo={relatedTo}
            relationId={relationId}
            relationName={relationName}
          />
          {/* {downloadPermission && <GoDownload style={styles.goDownloadIcon} />} */}
        </Box>
        <Toaster />
      </Box>
    </>
  );
}

export default InfoboxHeader;
