import CancelIcon from "@mui/icons-material/Cancel";
import { Box, Button, Modal, Paper, Typography } from "@mui/material";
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
  primaryContactCaseRoleId: yup
    .string("Select Primary Conatct Case Role")
    .required("Primary Conatct Case Role is required"),
});

const AddDataModal = ({ open, handleClose, comId = "" }) => {
  const [visibility, setVisibility] = useState({
    contact: false,
  });
  const { clientData, fetchClientData } = useContext(ClientContext);
  const [Contacts, setContacts] = useState([]);
  const [caseRoles, setCaseRoles] = useState([]);
  const [projectVal, setProjectVal] = useState(false);
  const [selected, setSelected] = React.useState([]);
  const { detailedCase } = useContext(CaseContext);
  const [companyProjects, setCompanyProjects] = useState(null);

  // const addProjectFormik = useFormik({
  //   initialValues: {
  //     caseTypeId: null,
  //     primaryContactId: null,
  //     primaryContactName: null,
  //     primaryContactEmail: null,
  //     primaryContactTitle: null,
  //     primaryContactRole: null,
  //     primaryContactCaseRoleId: null,
  //     CaseSendSurvey: null,
  //     ContactAssociation: null,
  //   },
  //   validationSchema: validationSchema,
  //   onSubmit: (values) => {
  //     // addContacts(values, false);
  //     // console.log("submit", values)
  //   },
  // });
  const addProjectFormik = useFormik({
    initialValues: {
      casecontact: null,
      caseTypeId: null,
      primaryContactId: null,
      primaryContactName: null,
      primaryContactEmail: null,
      primaryContactTitle: null,
      primaryContactRole: null,
      primaryContactCaseRoleId: null,
      CaseSendSurvey: null,
      ContactAssociation: null,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      addContact(values, false);
      // console.log("submit", values)
    },
  });

  useEffect(() => {
    const fetchData = async (caseId) => {
      try {
        fetchClientData();
        const response1 = await axios.get(
          `${BaseURL}/api/v1/contacts/${localStorage.getItem(
            "userid"
          )}/1/get-contacts`
        );
        setContacts(response1?.data.data);

        const response2 = await axios.get(
          `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/caseroles`
        );
        setCaseRoles(response2?.data.data);

        const response3 = await axios.get(
          `${BaseURL}/api/v1/case/${localStorage.getItem(
            "userid"
          )}/${caseId}/projects`
        );
        setCompanyProjects(response3?.data.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  // const handleFormSubmit = async () => {
  //   if (!projectVal) {
  //     const apiUrl = `${BaseURL}/api/v1/case/${localStorage.getItem(
  //       "userid"
  //     )}/casecontact/add`;
  //     const data = {
  //       contactsId: selected,
  //       caseId: detailedCase?.caseId,
  //     };

  //     toast.promise(
  //       (async () => {
  //         const response = await axios.post(apiUrl, data);
  //         if (response?.data?.success) {
  //           // fetchParentData();
  //           // setPortfolioName("");
  //           // setCompany("");
  //           // fetchAddedCaseContacts();
  //           handleClose();
  //         }
  //         return response;
  //       })(),
  //       {
  //         loading: "Adding New Contacts to Case...",
  //         success: (response) =>
  //           response?.data?.message || "Contacts added to Case successfully",
  //         error: (response) =>
  //           response?.data?.error?.message ||
  //           "Failed to adding new Contacts to Case.",
  //       }
  //     );
  //   }
  //   // else {
  //   //     CheckValidation();
  //   // }
  // };

  // const toggleVisibility = (key) => {
  //   setVisibility((prevState) => ({
  //     ...prevState,
  //     [key]: !prevState[key],
  //   }));
  // };

  const casecontact =
    comId !== "" ? comId : addProjectFormik.values?.casecontact;

  const addContact = async (values, isForceAdd) => {
    toast.loading("Adding New Case Contact...");
    try {
      const response = await axios.post(
        `${BaseURL}/api/v1/case/${localStorage.getItem(
          "userid"
        )}/${casecontact}/add`,
        {
          caseDetails: values,
          forceCaseCreate: isForceAdd,
        }
      );
      const { caseCompositionExists, casesWithSameComposition, caseData } =
        response?.data?.data;
      if (caseCompositionExists && !isForceAdd) {
        // setExistingCases(casesWithSameComposition);
        // setIsCaseExist(true);
        toast.dismiss();
      } else {
        handleClose();
        // handleFetchAllCases();
        addProjectFormik.resetForm();
        toast.dismiss();
        toast.success(
          `Your Case is successfully Created. Case iD- ${caseData?.caseCode}`
        );
      }
      return response;
    } catch (error) {
      toast.dismiss();
      toast.error(
        error?.response?.data.message ||
          "Failed to adding new Case. Server Error !"
      );
      console.error(error);
    }
  };

  useEffect(() => {
    if (!addProjectFormik.values.primaryContactId) {
      const { primaryContactName } = addProjectFormik.values;
      addProjectFormik.setFieldValue(
        "primaryContactEmail",
        primaryContactName
          ? `${primaryContactName
              .toLowerCase()
              .replace(/\s+/g, ".")}@example.com`
          : ""
      );
      addProjectFormik.setFieldValue(
        "primaryContactTitle",
        primaryContactName ? "Roll for manually entered contact" : ""
      );
    }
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
  }, [
    addProjectFormik.values.primaryContactId,
    addProjectFormik.values.primaryContactName,
  ]);

  useEffect(() => {}, [addProjectFormik.values]);

  const handleModalClose = () => {
    addProjectFormik.resetForm();
    handleClose();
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
            {/* <Typography sx={{ fontWeight: 600, px: 2 }}>
              Basic Details
            </Typography> */}
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <SelectBox
                label="Choose from Contacts"
                name="primaryContactId"
                width={styles.textFiled}
                formik={addProjectFormik}
                selectOptions={Contacts?.map((item) => ({
                  id: item.contactId,
                  name: item.firstName + " " + item.lastName,
                }))}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <InputBox
                label="Enter Name"
                name="primaryContactName"
                width={styles.textFiled}
                formik={addProjectFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mt: 1 }}>
              <InputBox
                // disabled={true}
                label="Enter Email"
                name="primaryContactEmail"
                width={styles.textFiled}
                formik={addProjectFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mt: 1 }}>
              <InputBox
                // disabled={true}
                label="Enter Title"
                name="primaryContactRole"
                width={styles.textFiled}
                formik={addProjectFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1, width: "20px" }}>
              <SelectBox
                label="Choose Role"
                name="primaryContactCaseRoleId"
                width={styles.textFiled1}
                formik={addProjectFormik}
                selectOptions={caseRoles?.map((item) => ({
                  id: item.caseRoleId,
                  name: item.caseRoleName,
                }))}
              />
              {/* </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}> */}
              <SelectBox
                label="Send Survey"
                name="CaseSendSurvey"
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
              <SelectBox
                label="Choose Association"
                name="ContactAssociation"
                width={styles.textFiled}
                formik={addProjectFormik}
                selectOptions={caseRoles?.map((item) => ({
                  id: item.caseAssociationId,
                  name: item.caseAssociationName,
                }))}
              />
            </Box>
          </Box>
          {/* <Box sx={{ ...styles.flexBox, border: "none" }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            ></Box>
          </Box> */}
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
