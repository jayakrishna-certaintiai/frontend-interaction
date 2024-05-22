import AddIcon from "@mui/icons-material/Add";
import { Box, Button, CircularProgress, Table, TableContainer } from "@mui/material";
import axios from "axios";
import React, { useEffect, useContext, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { BaseURL } from "../../../constants/Baseurl";
import MiniTableHeader from "../../Common/MiniTableHeader";
import UpdationDetails2 from "../../Common/UpdationDetails2";
// import CaseContactModal from "../Cases/CaseContactModal";
import CasesTableBody from "../CasesTableBody";
import { useHasAccessToFeature } from "../../../utils/helper/HasAccessToFeature";
import AddDataModal from "./AddDataModal";
import TableHeader from "../../Common/TableHeader";
import { CaseContext } from "../../../context/CaseContext";
import CaseContactDetails from "./CaseContactDetails";

const tableData = {
  columns: [
    "Contact Name",
    "Email Address",
    "Title",
    "Role",
    "Phone Number",
    "Association",
    "Survey",
  ],
  rows: [
    {
      id: 1,
      name: "Adam Smith",
      email: "adam.smith@apple.com",
      employeeTitle: "Finance Head",
      roleId: "project manager",
      phone: "(336) 222-7000",
      associationIds: "sdf",
      sendSurvey: "yes",
    },
  ],
};

function CaseContactTab({ data, comId, caseId, fetchCompanyContacts }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [clientsData, setClientsData] = useState(null);
  const [itemsPerPage, setItemsPerPage] = useState(20);
  const { detailedCase } = useContext(CaseContext);
  const [loading, setLoading] = useState(false);
  // console.log()
  // useEffect(() => {
  //   console.log("clientdata", clientsData);
  // }, [clientsData]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response1 = await axios.get(
        `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${
          detailedCase?.caseId
        }/contacts`
      );
      setClientsData(response1?.data.data);
      // console.log("response1:", response1?.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(false)
      console.error(error);
    }
  };
  useEffect(() => {
    console.log("clientdata", caseId);
  }, []);

  const { caseData } = useContext(CaseContext);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchData();
  }, [detailedCase?.caseId]);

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
    toast
      .promise(addContact(contactInfo), {
        loading: "Adding New Contact...",
        success: (data) => data?.message || "Contact added successfully",
        error: (error) =>
          error.response?.data?.error?.message || "Failed to add contact.",
      })
      .then(() => {
        fetchCompanyContacts();
      })
      .catch((error) => {
        console.error("Contact addition failed:", error);
      });
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };
  return (
    <>
      <Box
        sx={{
          borderTop: "1px solid #E4E4E4",
          p: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ mt: "10px" }}>
            <b>Case Contacts :</b>
          </Box>
          {useHasAccessToFeature("F011", "P000000007") && (
            <Button
              sx={{
                textTransform: "capitalize",
                borderRadius: "20px",
                backgroundColor: "#00A398",
                color: "white",
                mr: 2,
                "&:hover": {
                  backgroundColor: "#00A398",
                },
              }}
              onClick={() => setModalOpen(!modalOpen)}
            >
              <AddIcon style={{ fontSize: "17px", marginRight: "3px" }} />
              New Case Contact
            </Button>
          )}
          <AddDataModal
            open={modalOpen}
            handleClose={handleModalClose}
            onAddContact={handleAddContact}
            clients={clientsData}
            handleFetchAllContacts={fetchData}
          />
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
          <Table sx={{ minWidth: 60 }} aria-label="simple table">
            <TableHeader tableData={tableData} />
            <CaseContactDetails
              data={clientsData}
              currentPage={currentPage}
              itemsPerPage={itemsPerPage}
            />
          </Table>
          {loading && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "50px",
                  minHeight: "380px",
                }}
              >
                <CircularProgress sx={{ color: "#00A398" }} />
              </div>
            )}
            {clientsData?.length === 0 && (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "50px",
                  minHeight: "380px",
                }}
              >
                No contact found. Please add conatct.
              </div>
            )}
        </TableContainer>
      </Box>
      <Toaster />
    </>
  );
}

export default CaseContactTab;
