import { Box, Table, TableContainer } from "@mui/material";
import axios from "axios";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { BaseURL } from "../../../constants/Baseurl";
import CaseContactModal from "./CaseContactModal";
import { useHasAccessToFeature } from "../../../utils/helper/HasAccessToFeature";
import MailLogo2 from "../../Cases/ContactTab/img/npc.png";

function PrimaryContactModal({ comId, fetchCompanyContacts }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [clientsData, setClientsData] = useState(null);
  const [primaryContact, setPrimaryContact] = useState(null);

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
  const handlePrimaryContact = (value) => {
    setPrimaryContact(value);
  };

  const handleAddContact = async (contactInfo) => {
    toast
      .promise(addContact(contactInfo), {
        loading: "Adding New Case Contact...",
        success: (data) =>
          data?.message || "Primary Case Contact added successfully",
        error: (error) =>
          error.response?.data?.error?.message ||
          "Failed to add Primary Case Contact.",
      })
      .then(() => {
        fetchCompanyContacts();
      })
      .catch((error) => {
        console.error("Primary Case Contact addition failed:", error);
      });
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };
  return (
    <>
      <Box
        sx={{
          //   borderTop: "1px solid #E4E4E4",
          p: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          {useHasAccessToFeature("F011", "P000000007") && (
            <Box sx={{ paddingRight: "-10px" }}>
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  color: "#FD5707",
                  fontWeight: 600,
                  textDecoration: "underline",
                  cursor: "pointer",
                }}
                onClick={() => setModalOpen(!modalOpen)}
              >
                {/* No Primary Contact assigned */}
                {primaryContact ? (
                  <Box
                    sx={{
                      marginLeft: "8px",
                      marginLeft: "-0.3rem",
                    }}
                  >
                    {primaryContact}
                  </Box>
                ) : (
                  <Box
                    sx={{
                      marginLeft: "8px",
                      color: "#FD5707",
                      marginLeft: "-0.3rem",
                    }}
                  >
                    No primary contact assigned.
                  </Box>
                )}
              </span>
            </Box>
          )}
          {/* <CaseContactModal
            handlePrimaryContact={handlePrimaryContact}
            open={modalOpen}
            handleClose={handleModalClose}
            onAddContact={handleAddContact}
            client={clientsData}
          /> */}
        </Box>
      </Box>
      <Box>
        <TableContainer
          sx={{
            width: "100%",
            overflowX: "auto",
            maxHeight: "50vh",
          }}
        >
          <Table aria-label="simple table" stickyHeader></Table>
        </TableContainer>
      </Box>
      <Toaster />
    </>
  );
}

export default PrimaryContactModal;
