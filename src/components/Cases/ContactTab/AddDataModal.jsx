import CancelIcon from "@mui/icons-material/Cancel";
import {
  Box,
  Button,
  Modal,
  Paper,
  Typography,
  Checkbox,
  Select,
  MenuItem,
} from "@mui/material";
import axios from "axios";
import { useFormik } from "formik";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import * as yup from "yup";
import { BaseURL } from "../../../constants/Baseurl";
import { ClientContext } from "../../../context/ClientContext";
import InputBox from "../../Common/InputBox";
import SelectBox from "../../Common/SelectBox";
import { CaseContext } from "../../../context/CaseContext";
import { color } from "highcharts";

const styles = {
  paperStyle: {
    boxShadow: "0px 3px 6px #0000001F",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    borderRadius: "20px",
    margin: "auto",
    maxWidth: "70%",
    width: "35rem",
    maxHeight: "90vh",
    overflowY: "auto",
  },
  titleStyle: {
    textAlign: "left",
    fontWeight: 600,
    fontSize: "13px",
    color: "white",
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
  flexBox: {
    display: "flex",
    flexDirection: "column",
    // borderBottom: "1px solid #E4E4E4",
  },
  flexBoxItem: {
    display: "flex",
    justifyContent: "space-between",
    mt: 1,
    gap: 2,
    px: 2,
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
    mb: 0.5,
  },
  topBoxStyle: {
    borderBottom: "1px solid #E4E4E4",
    px: 2.0,
    textAlign: "left",
    py: 1,
    marginLeft: "12px",
    marginRight: "12px",
    borderRadius: "15px",
    height: "35px",
  },
  textFiled: {
    width: "530px",
  },
  textFiled1: {
    width: "255px",
  },
};

const validationSchema = yup.object({
  // primaryContactId: yup
  //   .string("Select Primary Conatct")
  //   .required("Primary Conatct is required"),
  roleId: yup
    .string("Select Primary Conatct Case Role")
    .required("Primary Conatct Case Role is required"),
});

const AddDataModal = ({
  open,
  handleClose,
  comId = "",
  handleFetchAllContacts,
  primaryContact = false
}) => {
  const { clientData, fetchClientData } = useContext(ClientContext);
  const { selectedCase } = useContext(CaseContext);
  const { selectedProject } = useContext(CaseContext);
  const [Contacts, setContacts] = useState([]);
  const [caseRoles, setCaseRoles] = useState([]);
  const [companyProjects, setCompanyProjects] = useState(null);
  const [companyContacts, setCompanyContacts] = useState(null);
  const [selectAllProjects, setSelectAllProjects] = useState(false);
  const [existingContacts, setExistingContacts] = useState([]);
  const [isContactsExist, setIsContactsExist] = useState(false);
  const [selectedProjects, setSelectedProjects] = useState([]);

  // console.log("primaryContact",primaryContact);

  const addProjectFormik = useFormik({
    initialValues: {
      caseId: selectedCase?.caseId,
      caseProjectId: selectedProject?.caseProjectId,
      contactId: null,
      // primaryContactId: null,
      firstName: null,
      lastName: null,
      email: null,
      roleId: null,
      sendSurvey: null,
      associationIds: null,
      employeeTitle: null,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      addContact(values, false);
      // console.log("submit", values)
    },
  });
  useEffect(() => {
    const { contactId } = addProjectFormik.values;
    addProjectFormik.setFieldValue(
      "email",
      contactId
        ? Contacts.find((contact) => contact.contactId === contactId)?.email
        : null
    );
    addProjectFormik.setFieldValue(
      "employeeTitle",
      contactId
        ? Contacts.find((contact) => contact.contactId === contactId)
            ?.employeeTitle
        : null
    );
  }, [addProjectFormik.values.contactId]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        fetchClientData();
        const response1 = await axios.get(
          `${BaseURL}/api/v1/contacts/${localStorage.getItem(
            "userid"
          )}/1/get-contacts`
        );
        setCompanyContacts(response1?.data.data);

        const response2 = await axios.get(
          `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/caseroles`
        );
        setCaseRoles(response2?.data.data);

        const response3 = await axios.get(
          `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/${
            selectedCase?.caseId
          }/projects`
        );
        setCompanyProjects(response3?.data.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, [selectedCase.caseId]);

  // const forceContactsAdd = () => {
  //   setIsContactsExist(false);
  //   addCase(addProjectFormik.values, true);
  // };

  const handleContactsExistModal = (view) => {
    setIsContactsExist(view);
  };

  const casecontact =
    comId !== "" ? comId : addProjectFormik.values?.casecontact;

  const addContact = async (values, isForceAdd) => {
    toast.loading("Adding New Case Contact...");
    try {
      console.log(values);
      const response = await axios.post(
        `${BaseURL}/api/v1/case/${localStorage.getItem(
          "userid"
        )}/casecontact/add`,
        {
          ...values,
          addNewContact:
            values.contactId == null || values?.contactId?.length < 1
              ? true
              : false,
          sendSurvey: values.sendSurvey == "yes" ? true : false,
          primaryCaseContact: primaryContact
        }
      );
      const { contactCompositionExists, contactWithSameComposition } =
        response?.data?.data;
      if (contactCompositionExists && !isForceAdd) {
        setExistingContacts(contactWithSameComposition);
        setIsContactsExist(true);
        toast.dismiss();
      } else {
        handleClose();
        addProjectFormik.resetForm();
        toast.dismiss();
        toast.success(`Your Contact is successfully Created.`);
      }
      handleFetchAllContacts();
      handleClose();
      return response;
    } catch (error) {
      toast.dismiss();
      handleClose();
      // toast.error(
      //   error?.response?.data.message ||
      //     "Failed to adding new Contact. Server Error !"
      // );
      // console.error(error);
    }
  };

  useEffect(() => {
    if (!addProjectFormik.values.primaryContactId) {
      const { primaryContactName } = addProjectFormik.values;
      addProjectFormik.setFieldValue(
        "email",
        primaryContactName
          ? `${primaryContactName
              .toLowerCase()
              .replace(/\s+/g, ".")}@example.com`
          : ""
      );
      addProjectFormik.setFieldValue(
        "employeeTitle",
        primaryContactName ? "Roll for manually entered contact" : ""
      );
    }
    const { primaryContactId } = addProjectFormik.values;
    addProjectFormik.setFieldValue(
      "email",
      primaryContactId
        ? Contacts.find((contact) => contact.contactId === primaryContactId)
            ?.email
        : null
    );
    addProjectFormik.setFieldValue(
      "roleId",
      primaryContactId
        ? Contacts.find((contact) => contact.contactId === primaryContactId)
            ?.employeeTitle
        : null
    );
  }, [
    addProjectFormik.values.primaryContactId,
    addProjectFormik.values.primaryContactName,
  ]);

  useEffect(() => {}, [addProjectFormik.values]);

  const handleModalClose = () => {
    addProjectFormik.resetForm();
    handleClose();
  };
  const handleToggleSelectAll = () => {
    setSelectAllProjects((prev) => !prev);
    const allProjectIds = companyProjects.map((project) => project.projectId);
    addProjectFormik.setFieldValue(
      "associationIds",
      selectAllProjects ? [] : allProjectIds
    );
  };

  return (
    <Modal open={open} onClose={handleModalClose} sx={styles.modalStyle}>
      <Paper sx={styles.paperStyle}>
        <Box
          sx={{
            ...styles.topBoxStyle,
            display: "flex",
            justifyContent: "space-between",
            backgroundColor: "#00A398",
            marginTop: "16px",
            marginBottom: "-0.5rem",
          }}
        >
          <Typography variant="h6" sx={styles.titleStyle}>
            Add Contact into Case
          </Typography>
          <CancelIcon
            sx={{
              color: "#9F9F9F",
              marginTop: "-3px",
              cursor: "pointer",
              "&: hover": { color: "#FD5707" },
            }}
            onClick={handleModalClose}
          />
        </Box>
        <form onSubmit={addProjectFormik.handleSubmit}>
          <Box sx={styles.flexBox}>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <SelectBox
                label="Choose from Contacts"
                name="contactId"
                width={styles.textFiled}
                formik={addProjectFormik}
                selectOptions={companyContacts?.map((item) => ({
                  id: item.contactId,
                  firstName: item.firstName,
                  lastName: item.lastName,
                  name: item.firstName + " " + item.lastName,
                }))}
                onChange={(event, newValue) => {
                  if (newValue) {
                    const selectedContact = companyContacts.find(
                      (contact) => contact.contactId === event.target.value
                    );
                    if (selectedContact) {
                      addProjectFormik.setFieldValue(
                        "firstName",
                        selectedContact.firstName
                      );
                      addProjectFormik.setFieldValue(
                        "lastName",
                        selectedContact.lastName
                      );
                    }
                  } else {
                    addProjectFormik.setFieldValue("firstName", "");
                    addProjectFormik.setFieldValue("lastName", "");
                  }
                }}
              />
            </Box>
            {console.log(
              "primary",
              addProjectFormik.values.firstName +
                " " +
                addProjectFormik.values.lastName
            )}
            {!addProjectFormik.values.contactId && (
              <>
                <Box sx={{ ...styles.flexBoxItem, mt: 1 }}>
                  <InputBox
                    label="First Name"
                    name="firstName"
                    width={styles.textFiled}
                    formik={addProjectFormik}
                  />
                </Box>
                <Box sx={{ ...styles.flexBoxItem, mt: 1 }}>
                  <InputBox
                    label="Last Name"
                    name="lastName"
                    width={styles.textFiled}
                    formik={addProjectFormik}
                  />
                </Box>
              </>
            )}
            <Box sx={{ ...styles.flexBoxItem, mt: 1 }}>
              <InputBox
                label="Contact Email"
                name="email"
                width={styles.textFiled}
                formik={addProjectFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mt: 1 }}>
              <InputBox
                label="Contact Title"
                name="employeeTitle"
                width={styles.textFiled}
                formik={addProjectFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1, width: "20px" }}>
              <SelectBox
                label="Choose Role"
                name="roleId"
                width={styles.textFiled1}
                formik={addProjectFormik}
                selectOptions={caseRoles?.map((item) => ({
                  id: item.caseRoleId,
                  name: item.caseRoleName,
                }))}
              />
              <SelectBox
                label="Survey Participation"
                name="sendSurvey"
                width={styles.textFiled1}
                formik={addProjectFormik}
                // selectOptions={caseRoles?.map((item) => ({
                //   id: item.caseSurveyId,
                //   name: item.caseName,
                // }))}
                selectOptions={[
                  { id: "yes", name: "Yes" },
                  { id: "no", name: " " },
                ]}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              {console.log("company projects : ", companyProjects)}
              {/* <SelectBox
                multiple
                label="Choose Association"
                name="associationIds"
                width={styles.textFiled}
                formik={addProjectFormik}
                selectOptions={companyProjects?.map((item) => ({
                  id: item.caseProjectId,
                  name: item.projectName,
                }))}
              /> */}
              <Box sx={{  width: "100%" }}>
                Choose Project
              
              <Select
                multiple
                sx={{ ...styles.inputBase, border: "none", width: "100%" }}
                placeholder="Select projects"
                value={selectedProjects}
                onChange={(e) => {
                  setSelectedProjects(e.target.value);

                  // const selectedTo = e.target.value.map((project) => {
                  //   const foundProject = caseProjects.find(
                  //     (p) => p.caseProjectId === project
                  //   );
                  //   return foundProject ? foundProject.email : "";
                  // });
                  addProjectFormik.setFieldValue(
                    "associationIds",
                    e.target.value
                  );
                }} // update selected projects
              >
                {companyProjects?.map((project, index) => (
                  <MenuItem key={index} value={project.caseProjectId}>
                    {project.projectName}
                  </MenuItem>
                ))}
              </Select>
              </Box>
              {/* <Checkbox
                checked={selectAllProjects}
                onChange={handleToggleSelectAll}
              />
              Select All Projects */}
            </Box>
          </Box>
          <Box sx={styles.buttonBox}>
            <Button
              variant="contained"
              sx={styles.buttonStyle}
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={styles.uploadButtonStyle}
              type="submit"
              // onClick={() => {
              //   handlePrimaryContact(
              //     addProjectFormik.values.firstName +
              //       " " +
              //       addProjectFormik.values.lastName
              //   );
              // }}
            >
              Add Contact
            </Button>
          </Box>
        </form>
        <Toaster />
      </Paper>
    </Modal>
  );
};

export default AddDataModal;
