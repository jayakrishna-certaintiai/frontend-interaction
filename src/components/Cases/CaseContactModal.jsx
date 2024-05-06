import { Box, Button, Modal, Paper, Typography } from "@mui/material";
import React, { useEffect, useContext, useState } from "react";
// import SelectBox from "../Common/SelectBox";
import SelectBox from "../Common/SelectBox";
import { useFormik } from "formik";
import InputBox from "../Common/InputBox";
import { ClientContext } from "../../context/ClientContext";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";
import MailLogo from "../../components/Cases/MainPanel/img/pc.png";
import AddDataModal from "../../components/Cases/AddDataModal";
import toast, { Toaster } from "react-hot-toast";

const styles = {
  paperStyle: {
    boxShadow: "0px 3px 6px #0000001F",
    display: "flex",
    flexDirection: "column",
    borderRadius: "20px",
    margin: "auto",
    maxWidth: "90%",
    width: 300,
    height: "30%",
  },
  flexBoxItem: {
    mt: 4,
    gap: 0.5,
    px: 2,
  },
  textFiled: {
    width: "265px",
  },
  titleStyle: {
    borderBottom: "1px solid #E4E4E4",
    px: 2.5,
    textAlign: "left",
    fontWeight: 600,
    fontSize: "13px",
    py: 1,
  },
  buttonStyle: {
    mr: 1,
    borderRadius: "20px",
    textTransform: "capitalize",
    backgroundColor: "#9F9F9F",
    "&:hover": { backgroundColor: "#9F9F9F" },
  },
  uploadButtonStyle: {
    borderRadius: "20px",
    textTransform: "capitalize",
    backgroundColor: "#00A398",
    "&:hover": { backgroundColor: "#00A398" },
    width: "62%",
    height: "35px",
  },
  modalStyle: {
    display: "flex",
  },
  buttonBox: {
    mt: 1,
    display: "flex",
    justifyContent: "flex-end",
    px: 2,
    mb: 2,
  },
  sectionStyle: { fontWeight: 600, px: 2, cursor: "pointer" },
};

const CaseContactModal = ({
  comId,
  open,
  handleClose,
  onAddContact,
  clients,
  fetchCompanyContacts,
}) => {
  const [errors, setErrors] = useState({});
  const { clientData, fetchClientData } = useContext(ClientContext);
  const [contactData, setContactData] = useState({
    email: "",
  });
  const [Contacts, setContacts] = useState([]);
  const [caseRoles, setCaseRoles] = useState([]);
  const [clientsData, setClientsData] = useState(null);

  const addProjectFormik = useFormik({
    initialValues: {
      caseTypeId: null,
      primaryContactId: null,
      primaryContactCaseRoleId: null,
      primaryContactEmail: null,
      primaryContactRole: null,
    },
  });

  const handleChange = (e) => {
    setContactData({ ...contactData, [e.target.name]: e.target.value });
  };

  const [modalOpen, setModalOpen] = useState(false);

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

  // const handleAddContact = () => {
  //   let newErrors = {};

  //   // Validate each required field
  //   if (!contactData.firstName.trim()) newErrors.firstName = "Name is required";
  //   if (!contactData.email.trim()) newErrors.email = "Email is required";

  //   if (Object.keys(newErrors).length > 0) {
  //     setErrors(newErrors);
  //     return;
  //   } else {
  //     setErrors({});
  //     onAddContact(contactData);
  //     handleClose();
  //   }
  // };

  useEffect(() => {
    const fetchData = async () => {
      try {
        fetchClientData();
        const response = await axios.get(
          `${BaseURL}/api/v1/contacts/${localStorage.getItem(
            "userid"
          )}/1/get-contacts`
        );
        setContacts(response?.data.data);
        const response2 = await axios.get(
          `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/caseroles`
        );
        setCaseRoles(response2?.data.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const { primaryContactId } = addProjectFormik.values;
    addProjectFormik.setFieldValue(
      "primaryContactEmail",
      primaryContactId
        ? Contacts.find((contact) => contact.contactId === primaryContactId)
            ?.email
        : null
    );
    addProjectFormik.setFieldValue(
      "primaryContactRole",
      primaryContactId
        ? Contacts.find((contact) => contact.contactId === primaryContactId)
            ?.employeeTitle
        : null
    );
  }, [addProjectFormik.values.primaryContactId]);

  return (
    <Modal open={open} onClose={handleClose} sx={styles.modalStyle}>
      <Paper sx={styles.paperStyle}>
        <Typography variant="h6" sx={styles.titleStyle}>
          Add Primary Case Contact
        </Typography>
        <Box sx={styles.flexBox}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              marginTop: "10px",
              ...styles.flexBoxItem,
            }}
          >
            Already have information?
            <Typography
              variant="body1"
              sx={{
                color: "#29B1A8",
                fontSize: "13px",
                cursor: "pointer",
                textDecoration: "underline",
              }}
              onClick={() => setModalOpen(!modalOpen)}
            >
              Add Data
            </Typography>
          </Box>
          <AddDataModal
            open={modalOpen}
            handleClose={handleModalClose}
            onAddContact={handleAddContact}
            clients={clientsData}
          />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              marginTop: "20px",
              ...styles.flexBoxItem,
            }}
          >
            <span style={{ marginRight: "0.5rem" }}>Fetch Information</span>
            <img
              src={MailLogo}
              alt="Mail Logo"
              height="23rem"
              style={{ cursor: "pointer" }}
            />
          </Box>
        </Box>
      </Paper>
    </Modal>
  );
};

export default CaseContactModal;
