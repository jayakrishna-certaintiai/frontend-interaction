import { Box, Button, Checkbox, Modal, Paper, Typography } from "@mui/material";
import axios from "axios";
import { useFormik } from "formik";
import { default as React, useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import * as yup from "yup";
import { BaseURL } from "../../constants/Baseurl";
import { FilterListContext } from "../../context/FiltersListContext";
import { fetchCitiesForStateAndCountry } from "../../utils/helper/FetchCitiesForStateAndCountry ";
import { fetchStatesForCountry } from "../../utils/helper/FetchStatesForCountry ";
import InputBox from "../Common/InputBox";
import SelectBox from "../Common/SelectBox";
import { Authorization_header } from "../../utils/helper/Constant";
import YearPicker from "../Common/YearPicker";

const validationSchema = yup.object({
  companyName: yup
    .string("Enter your Account Name")
    .required("Account Name is required"),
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
    width: 700,
    maxHeight: "90vh",
    overflowY: "auto",
    scrollbarWidth: "none", // For Firefox
    msOverflowStyle: "none", // For Internet Explorer 10+
    "&::-webkit-scrollbar": {
      display: "none", // For WebKit browsers like Chrome and Safari
    },
    padding: "10px"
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
  expandMoreIcon: {
    borderRadius: "50%",
    fontSize: "15px",
    backgroundColor: "#404040",
    color: "white",
    mr: 1,
    transition: "transform 0.3s ease",
  },
};

const countries = [
  "Australia",
  "Canada",
  "Ireland",
  "Romania",
  "Sweden",
  "United Kingdom",
  "United States"
];

const CompanyModal = ({ open, handleClose, getData }) => {
  const [isSameAddress, setIsSameAddress] = useState(false);
  const [cities, setCities] = useState([]);
  const [shippingCities, setShippingCities] = useState([]);
  const [countryStates, setCountryStates] = useState([]);
  const [countryShippingStates, setCountryShippingStates] = useState([]);
  const { clientList } = useContext(FilterListContext);
  const addCompanyFormik = useFormik({
    initialValues: {
      companyId: "",
      parentCompanyId: "",
      companyName: "",
      billingAddress: "",
      billingState: "",
      billingCountry: "",
      billingCity: "",
      shippingAddress: "",
      shippingCity: "",
      shippingState: "",
      shippingCountry: "",
      industry: "",
      email: "",
      phone: "",
      employeesCount: "",
      status: "",
      annualRevenue: "",
      SLA: "",
      SLASerialNumber: "",
      SLAExpiration: "",
      noOfLocation: "",
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (values.parentCompanyId === "") {
        toast.error("Parent Account is required");
        return;
      }
      addCompany(values)
        .then(() => {
          addCompanyFormik.resetForm();
        })
        .catch((error) => {
          console.error("Error adding company:", error);
        });
    },
  });

  const currentYear = new Date().getFullYear();

  const addCompany = async (values) => {
    toast.promise(
      (async () => {
        try {
          const response = await axios.post(
            `${BaseURL}/api/v1/company/${localStorage.getItem(
              "userid"
            )}/create-company`,
            values, Authorization_header()
          );
          if (response.data.success) {
            handleClose();
            getData();
          }
          return response;
        } catch (error) {
          throw error.response
            ? error.response
            : new Error("Network or server error");
        }
      })(),
      {
        loading: "Adding New Account...",
        success: (response) => {
          return response.data.message || "Account added successfully";
        },
        error: (error) => {
          console.error("first error: ", error);
          return error?.data?.error?.message || "Failed to add new Account.";
        },
      }
    );
  };

  const handleCheckboxChange = (event) => {
    setIsSameAddress(event.target.checked);
    if (event.target.checked) {
      const { billingAddress, billingCity, billingState, billingCountry } =
        addCompanyFormik.values;
      addCompanyFormik.setValues({
        ...addCompanyFormik.values,
        shippingAddress: billingAddress,
        shippingCity: billingCity,
        shippingState: billingState,
        shippingCountry: billingCountry,
      });
    } else {
      addCompanyFormik.setValues({
        ...addCompanyFormik.values,
        shippingAddress: "",
        shippingCity: "",
        shippingState: "",
        shippingCountry: "",
      });
    }
  };

  useEffect(() => {
    if (addCompanyFormik.values?.billingCountry) {
      fetchStatesForCountry(addCompanyFormik.values?.billingCountry).then(
        (statesArray) => {
          setCountryStates(statesArray);
        }
      );
    }
  }, [addCompanyFormik.values?.billingCountry]);

  useEffect(() => {
    if (addCompanyFormik.values?.shippingCountry) {
      fetchStatesForCountry(addCompanyFormik.values?.shippingCountry).then(
        (statesArray) => {
          setCountryShippingStates(statesArray);
        }
      );
    }
  }, [addCompanyFormik.values?.shippingCountry]);

  useEffect(() => {
    if (
      addCompanyFormik.values?.billingCountry &&
      addCompanyFormik.values?.billingState
    ) {
      fetchCitiesForStateAndCountry(
        addCompanyFormik.values?.billingCountry,
        addCompanyFormik.values?.billingState
      ).then((citiesArray) => {
        setCities(citiesArray);
      });
    }
  }, [
    addCompanyFormik.values?.billingCountry,
    addCompanyFormik.values?.billingState,
  ]);

  useEffect(() => {
    if (
      addCompanyFormik.values?.shippingCountry &&
      addCompanyFormik.values?.shippingState
    ) {
      fetchCitiesForStateAndCountry(
        addCompanyFormik.values?.shippingCountry,
        addCompanyFormik.values?.shippingState
      ).then((citiesArray) => {
        setShippingCities(citiesArray);
      });
    }
  }, [
    addCompanyFormik.values?.shippingCountry,
    addCompanyFormik.values?.shippingState,
  ]);

  return (
    <Modal open={open} onClose={handleClose} sx={styles.modalStyle}>
      <Paper sx={styles.paperStyle}>
        <Typography variant="h6" sx={styles.titleStyle}>
          Add New Account
        </Typography>
        <form onSubmit={addCompanyFormik.handleSubmit}>
          <Box sx={styles.flexBox}>
            <Typography sx={{ fontWeight: 600, px: 2 }}>General</Typography>
            <Box sx={styles.flexBoxItem}>
              <InputBox
                label="Account Name"
                name="companyName"
                formik={addCompanyFormik}
                required={true}
              />

              <SelectBox
                label="Parent Account"
                name="parentCompanyId"
                formik={addCompanyFormik}
                selectOptions={clientList?.map((item) => ({
                  id: item?.companyId,
                  name: item?.companyName,
                }))}
                required={false}
              />
            </Box>

            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <SelectBox
                label="Billing Country"
                name="billingCountry"
                formik={addCompanyFormik}
                required={true}
                selectOptions={countries?.map((item) => ({
                  id: item,
                  name: item,
                }))}
              />
              <InputBox
                label="Annual Revenue"
                name="annualRevenue"
                formik={addCompanyFormik}
                type="number"
              />
            </Box>

          </Box>

          <Box sx={styles.flexBox}>


            <Box sx={styles.flexBoxItem}>

              {/* <InputBox
                label="Number of Location"
                name="noOfLocation"
                formik={addCompanyFormik}
                type="number"
              /> */}
              <YearPicker label="Fiscal Year" startYear={currentYear - 5} endYear={currentYear + 1} name="year" formik={addCompanyFormik} required={true} />
              <InputBox
                label="Number of Employees"
                name="employeesCount"
                formik={addCompanyFormik}
                type="number"
              />

            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <InputBox
                label="Phone"
                name="phone"
                formik={addCompanyFormik}
                type="tel"
                inputProps={{ pattern: "[0-9]{10}" }}
              />
              <InputBox
                label="Email Address"
                name="email"
                formik={addCompanyFormik}
                type="email"
                required={false}
              />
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
              type="submit"
              sx={styles.uploadButtonStyle}
            >
              Add Account
            </Button>
          </Box>
        </form>
        <Toaster />
      </Paper>
    </Modal>
  );
};

export default CompanyModal;
