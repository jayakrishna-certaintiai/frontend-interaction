import CancelIcon from "@mui/icons-material/Cancel";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Box,
  Button,
  InputLabel,
  Modal,
  Paper,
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
import CaseExitsModal from "./CaseModalComponets/CaseExistsModal";

const styles = {
  paperStyle: {
    boxShadow: "0px 3px 6px #0000001F",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    borderRadius: "20px",
    margin: "auto",
    maxWidth: "90%",
    width: "35rem",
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

  topBoxStyle: {
    borderBottom: "1px solid #E4E4E4",
    px: 2.5,
    textAlign: "left",
    py: 1,
  },
  textFiled: {
    width: "530px",
  },
};

function getYears(startYear = 1950, endYear = 2100) {
  const years = [];
  for (let year = startYear; year <= endYear; year++) {
    years.push(`${year}`);
  }
  return years;
}
const AccYears = getYears();

const validationSchema = yup.object({
  caseTypeId: yup.string("Select Case Type").required("Case Type is required"),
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
  // primaryContactId: yup
  //   .string("Select Primary Conatct")
  //   .required("Primary Conatct is required"),
  // primaryContactCaseRoleId: yup
  //   .string("Select Primary Conatct Case Role")
  //   .required("Primary Conatct Case Role is required"),
});

const AddDataModal = ({
  open,
  handleClose,
  comId = "",
  handleFetchAllCases,
}) => {
  const [visibility, setVisibility] = useState({
    contact: false,
    caseContext: false,
    additionalDetails: false,
    keydates: false,
  });
  const { clientData, fetchClientData } = useContext(ClientContext);
  const [Contacts, setContacts] = useState([]);
  const [countries, setCountries] = useState([]);
  const [caseRoles, setCaseRoles] = useState([]);
  const [caseType, setCaseType] = useState([]);
  const [accounting_year, setAccounting_year] = useState("");
  const [assessment_year, setAssessment_year] = useState("");
  const [existingCases, setExistingCases] = useState([]);
  const [isCaseExist, setIsCaseExist] = useState(false);

  const currentYear = new Date().getFullYear().toString();

  const addProjectFormik = useFormik({
    initialValues: {
      caseTypeId: null,
      accountingYear: (parseInt(currentYear) - 1).toString(),
      assessmentYear: currentYear,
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
      additionalInformation: null,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      addCase(values, false);
      // console.log("submit", values)
    },
  });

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
          `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/caseroles`
        );
        setCaseRoles(response2?.data.data);

        const response3 = await axios.get(
          `${BaseURL}/api/v1/case/${localStorage.getItem("userid")}/casetypes`
        );
        setCaseType(response3?.data.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  const [errors, setErrors] = useState({});

  const toggleVisibility = (key) => {
    setVisibility((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  const companyId = comId !== "" ? comId : addProjectFormik.values?.companyId;

  const addCase = async (values, isForceAdd) => {
    toast.loading("Adding New Case...");
    try {
      const response = await axios.post(
        `${BaseURL}/api/v1/case/${localStorage.getItem(
          "userid"
        )}/${companyId}/create`,
        {
          caseDetails: values,
          forceCaseCreate: isForceAdd,
        }
      );
      const { caseCompositionExists, casesWithSameComposition, caseData } =
        response?.data?.data;
      if (caseCompositionExists && !isForceAdd) {
        setExistingCases(casesWithSameComposition);
        setIsCaseExist(true);
        toast.dismiss();
      } else {
        handleClose();
        handleFetchAllCases();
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
    const { primaryContactId, accountingYear } = addProjectFormik.values;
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
    setAccounting_year(accountingYear);
  }, [
    addProjectFormik.values.primaryContactId,
    addProjectFormik.values.accountingYear,
  ]);

  useEffect(() => {
    const { assessmentYear } = addProjectFormik.values;
    setAssessment_year(assessmentYear);
  }, [addProjectFormik.values.assessmentYear]);

  useEffect(() => {
    // console.log(addProjectFormik.values);
  }, [addProjectFormik.values]);

  const forceCaseAdd = () => {
    setIsCaseExist(false);
    addCase(addProjectFormik.values, true);
  };

  const handleCaseExistModal = (view) => {
    setIsCaseExist(view);
  };

  return (
    <Modal open={open} onClose={handleClose} sx={styles.modalStyle}>
      <Paper sx={styles.paperStyle}>
        <Box
          sx={{
            ...styles.topBoxStyle,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" sx={styles.titleStyle}>
            Add Contact into Case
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
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <SelectBox
                label="Primary Contact Name"
                name="primaryContactId"
                width={styles.textFiled}
                formik={addProjectFormik}
                selectOptions={Contacts?.map((item) => ({
                  id: item.contactId,
                  name: item.firstName + " " + item.lastName,
                }))}
              />
            </Box>

            <Box sx={{ ...styles.flexBoxItem, mt: 1 }}>
              <InputBox
                disabled={true}
                label="Primary Contact Email"
                name="primaryContactEmail"
                width={styles.textFiled}
                formik={addProjectFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <InputBox
                disabled={true}
                label="Primary Contact Title"
                name="primaryContactRole"
                width={styles.textFiled}
                formik={addProjectFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <SelectBox
                label="Primary Contact Case Role"
                name="primaryContactCaseRoleId"
                width={styles.textFiled}
                formik={addProjectFormik}
                selectOptions={caseRoles?.map((item) => ({
                  id: item.caseRoleId,
                  name: item.caseRoleName,
                }))}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <SelectBox
                label="Choose Association"
                name="chooseAssociation"
                width={styles.textFiled}
                formik={addProjectFormik}
                selectOptions={caseRoles?.map((item) => ({
                  id: item.caseRoleId,
                  name: item.caseRoleName,
                }))}
              />
            </Box>
          </Box>
          {/* <CaseExitsModal
            forceCaseAdd={forceCaseAdd}
            isCaseExist={isCaseExist}
            existCases={existingCases}
            handleCaseExistModal={handleCaseExistModal}
          /> */}
          <Box sx={styles.buttonBox}>
            {/* <Button
              variant="contained"
              sx={styles.buttonStyle}
              onClick={handleClose}
            >
              Cancel
            </Button> */}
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
