import CancelIcon from "@mui/icons-material/Cancel";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Box,
  Button,
  InputLabel,
  Modal,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useFormik } from "formik";
import React, { useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import * as yup from "yup";
import { BaseURL } from "../../constants/Baseurl";
import { ClientContext } from "../../context/ClientContext";
import InputBox from "../Common/InputBox";
import SelectBox from "../Common/SelectBox";

const validationSchema = yup.object({
  caseTypeId: yup
    .string("Select Case Type")
    .required("Case Type is required"),
  companyId: yup
    .string("Select Client Name")
    .required("Client Name is required"),
  countryId: yup
    .string("Select Client Location")
    .required("Client Location is required"),
  accountingYear: yup
    .string("Select your Accounting Year")
    .required("Accounting Year is required"),
  assessmentYear: yup
    .string("Select your Assessment Year")
    .required("Assessment Year is required"),
  primaryContactId: yup
    .string("Select Primary Conatct")
    .required("Primary Conatct is required"),
  primaryContactCaseRoleId: yup
    .string("Select Primary Conatct Case Role")
    .required("Primary Conatct Case Role is required"),

});

const styles = {
  paperStyle: {
    boxShadow: "0px 3px 6px #0000001F",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    borderRadius: "20px",
    margin: "auto",
    maxWidth: "90%",
    width: "40rem",
    maxHeight: "90vh",
    overflowY: "auto",
  },
  titleStyle: {
    textAlign: "left",
    fontWeight: 600,
    fontSize: "13px",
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
    borderBottom: "1px solid #E4E4E4",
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
  expandMoreIcon: {
    borderRadius: "50%",
    fontSize: "15px",
    backgroundColor: "#404040",
    color: "white",
    mr: 1,
    transition: "transform 0.3s ease",
  },
  topBoxStyle: {
    borderBottom: "1px solid #E4E4E4",
    px: 2.5,
    textAlign: "left",
    py: 1,
  },
};

const AccYears = [
  "2010",
  "2011",
  "2012",
  "2013",
  "2014",
  "2015",
  "2016",
  "2017",
  "2018",
  "2019",
  "2020",
  "2021",
  "2022",
  "2023",
  "2024",
  "2025",
  "2026",
  "2027",
  "2028",
  "2029",
  "2030",
  "2031",
  "2032",
  "2033",
  "2034",
  "2035",
  "2036",
  "2037",
  "2038",
  "2039",
  "2040",
];

const CaseModalForm = ({ open, handleClose, comId = "", handleFetchAllCases }) => {
  const [visibility, setVisibility] = useState({
    contact: false,
    additionalDetails: false,
    keydates: false,
  });
  const { clientData , fetchClientData} = useContext(ClientContext);
  const [Contacts, setContacts] = useState([]);
  const [countries, setCountries] = useState([]);
  const [caseRoles, setCaseRoles] = useState([]);
  const [caseType, setCaseType] = useState([]);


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

        const response1 = await axios.get(
          `${BaseURL}/api/v1/company/${localStorage.getItem(
            "userid"
          )}/countries`
        );
        setCountries(response1?.data.data);

        const response2 = await axios.get(
          `${BaseURL}/api/v1/case/${localStorage.getItem(
            "userid"
          )}/caseroles`
        );
        setCaseRoles(response2?.data.data);

        const response3 = await axios.get(
          `${BaseURL}/api/v1/case/${localStorage.getItem(
            "userid"
          )}/casetypes`
        );
        setCaseType(response3?.data.data);

      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  const toggleVisibility = (key) => {
    setVisibility((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  const addProjectFormik = useFormik({
    initialValues: {
      caseTypeId: null,
      accountingYear: null,
      assessmentYear: null,
      companyId: null,
      countryId: null,
      primaryContactId: null,
      primaryContactCaseRoleId: null,
      primaryContactEmail: null,
      primaryContactRole: null,
      caseDescription: null,
      caseCompletionStrategy: null,
      collateDate: null,
      reportGenerationDate: null,
      submissiondate: null,
    },

    validationSchema: validationSchema,
    onSubmit: (values) => {
      addCase(values);
      console.log("submit", values)
    },
  });

  const companyId = comId !== "" ? comId : addProjectFormik.values?.companyId;

  const addCase = async (values) => {
    toast.promise(
      (async () => {
        try {
          const response = await axios.post(
            `${BaseURL}/api/v1/case/${localStorage.getItem(
              "userid"
            )}/${companyId}/create`,
            {
              caseDetails: values
            }
          );
          if (response.data.success) {
            handleClose();
            handleFetchAllCases();
            addProjectFormik.resetForm();
          }
          return response;
        } catch (error) {
          throw error?.response
            ? error?.response
            : new Error("Network or server error");
        }
      })(),
      {
        loading: "Adding New Case...",
        success: (response) =>
          response?.data?.message || "Case added successfully",
        error: (response) =>
          response?.data?.message || "Failed to adding new Case.",
      }
    );
  };

  useEffect(() => {
    const { primaryContactId } = addProjectFormik.values;
    addProjectFormik.setFieldValue("primaryContactEmail", primaryContactId ? Contacts.find(contact => contact.contactId === primaryContactId)?.email : null);
    addProjectFormik.setFieldValue("primaryContactRole", primaryContactId ? Contacts.find(contact => contact.contactId === primaryContactId)?.employeeTitle : null);
    return () => {
    };
  }, [addProjectFormik.values.primaryContactId]);



  useEffect(() => {
    console.log(addProjectFormik.values);
  }, [addProjectFormik.values]);

  return (
    <Modal open={open} onClose={handleClose} sx={styles.modalStyle}>
      <Paper sx={styles.paperStyle}>
        <Box
          sx={{
            ...styles.topBoxStyle,
            display: "flex",
            justifyContent: "space-between",
          }}>
          <Typography variant="h6" sx={styles.titleStyle}>
            Add Case
          </Typography>
          <CancelIcon
            sx={{
              color: "#9F9F9F",
              cursor: "pointer",
              "&: hover": { color: "#FD5707" },
            }}
            onClick={handleClose}
          />
        </Box>
        <form onSubmit={addProjectFormik.handleSubmit}>
          <Box sx={styles.flexBox}>
            <Typography sx={{ fontWeight: 600, px: 2 }}>
              Basic Details
            </Typography>
            <Box sx={styles.flexBoxItem}>
              <SelectBox
                label="Case Type"
                name="caseTypeId"
                formik={addProjectFormik}
                required={true}
                selectOptions={caseType?.map((item) => ({
                  id: item.caseTypeId,
                  name: item.caseType,
                }))}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <SelectBox
                type="number"
                label="Accounting Year"
                name="accountingYear"
                formik={addProjectFormik}
                required={true}
                selectOptions={AccYears?.map((item) => ({
                  id: item,
                  name: item,
                }))}
              />
              <SelectBox
                type="number"
                label="Assessment Year"
                name="assessmentYear"
                formik={addProjectFormik}
                required={true}
                selectOptions={AccYears?.map((item) => ({
                  id: item,
                  name: item,
                }))}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <SelectBox
                label="Client"
                name="companyId"
                formik={addProjectFormik}
                required={true}
                selectOptions={clientData?.map((item) => ({
                  id: item.companyId,
                  name: item.companyName,
                }))}
              />
              <SelectBox
                label="Client Location"
                name="countryId"
                formik={addProjectFormik}
                required={true}
                selectOptions={countries?.map((item) => ({
                  id: item.countryId,
                  name: item.countryName,
                }))}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <SelectBox
                label="Primary Contact"
                name="primaryContactId"
                formik={addProjectFormik}
                required={true}
                selectOptions={Contacts?.map((item) => ({
                  id: item.contactId,
                  name: item.firstName + " " + item.lastName,
                }))}
              />
              <SelectBox
                label="Primary Contact Case Role"
                name="primaryContactCaseRoleId"
                formik={addProjectFormik}
                required={true}
                selectOptions={caseRoles?.map((item) => ({
                  id: item.caseRoleId,
                  name: item.caseRoleName,
                }))}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mt: 1 }}>
              <InputBox
                disabled={true}
                label="Primary Contact Email"
                name="primaryContactEmail"
                formik={addProjectFormik}
              />
              <InputBox
                disabled={true}
                label="Primary Contact Role"
                name="primaryContactRole"
                formik={addProjectFormik}
              />
            </Box>
          </Box>

          {/* Additional Details */}
          <Box sx={{ ...styles.flexBox }}>
            <Typography
              sx={{ fontWeight: 600, px: 2 }}
              onClick={() => toggleVisibility("additionalDetails")}>
              <ExpandMoreIcon
                sx={{
                  ...styles.expandMoreIcon,
                  transform: visibility.additionalDetails
                    ? "rotate(180deg)"
                    : "rotate(0deg)",
                }}
              />
              Case Context
            </Typography>
            {visibility.additionalDetails && (
              <Box sx={{ px: 2, mt: 1 }}>
                <InputLabel sx={styles.label}>Description</InputLabel>
                <TextField
                  multiline
                  rows={1}
                  sx={{ width: "100%", mb: 1 }}
                  InputProps={{
                    style: {
                      borderRadius: "20px",
                    },
                  }}
                  name="caseDescription"
                  type="text"
                  value={addProjectFormik.values.caseDescription}
                  onChange={addProjectFormik.handleChange}
                />
                <InputLabel sx={styles.label}>Case Completion Strategy</InputLabel>
                <TextField
                  multiline
                  rows={1}
                  sx={{ width: "100%", mb: 1 }}
                  InputProps={{
                    style: {
                      borderRadius: "20px",
                    },
                  }}
                  name="caseCompletionStrategy"
                  type="text"
                  value={addProjectFormik.values.caseCompletionStrategy}
                  onChange={addProjectFormik.handleChange}
                />
              </Box>
            )}
          </Box>
          <Box sx={{ ...styles.flexBox, border: "none" }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
              <Typography
                sx={{ fontWeight: 600, px: 2 }}
                onClick={() => toggleVisibility("keydates")}>
                <ExpandMoreIcon
                  sx={{
                    ...styles.expandMoreIcon,
                    transform: visibility.keydates
                      ? "rotate(180deg)"
                      : "rotate(0deg)",
                  }}
                />
                Key Dates
              </Typography>
            </Box>
            {visibility.keydates && (
              <>
                <Box sx={styles.flexBoxItem}>
                  <InputBox
                    type="date"
                    label="Collate Data"
                    name={`collateDate`}
                    formik={addProjectFormik}
                    selectOptions={countries?.map((item) => ({
                      id: item,
                      name: item,
                    }))}
                  />
                  <InputBox
                    type="date"
                    label="Report Generation"
                    name={`reportGenerationDate`}
                    formik={addProjectFormik}
                    selectOptions={countries?.map((item) => ({
                      id: item,
                      name: item,
                    }))}
                  />

                </Box>
                <Box sx={{ ...styles.flexBoxItem, mt: 1 }}>
                  <InputBox
                    type="date"
                    label="Submission"
                    name={`submissiondate`}
                    formik={addProjectFormik}
                    selectOptions={countries?.map((item) => ({
                      id: item,
                      name: item,
                    }))}
                  />
                </Box>
              </>
            )}
          </Box>
          <Box sx={styles.buttonBox}>
            <Button
              variant="contained"
              sx={styles.buttonStyle}
              onClick={handleClose}>
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={styles.uploadButtonStyle}
              type="submit">
              Add Case
            </Button>
          </Box>
        </form>
        <Toaster />
      </Paper>
    </Modal>
  );
};

export default CaseModalForm;
