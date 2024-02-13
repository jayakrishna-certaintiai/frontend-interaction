import {
  Box,
  Button,
  Checkbox,
  InputBase,
  InputLabel,
  Modal,
  Paper,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import { default as React, useContext } from "react";
import * as yup from "yup";
import InputBox from "../Common/InputBox";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";
import { AuthContext } from "../../context/AuthProvider";

const validationSchema = yup.object({
  companyName: yup
    .string("Enter your Company Name")
    .required("Company Name is required"),
  companyId: yup
    .string("Enter your Company Id")
    .required("Company Id is required"),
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

const CompanyModal = ({ open, handleClose, getData }) => {
  const { authState } = useContext(AuthContext);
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
      emplyyeesCount: "",
      status: "",
      annualRevenue: "",
      SLA: "",
      SLASerialNumber: "",
      SLAExpiration: "",
      noOfLocation: "",
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      addCompany(values);
    },
  });

  const addCompany = async (values) => {
    try {
      const response1 = await axios.post(
        `${BaseURL}/api/v1/company/${localStorage.getItem(
          "userid"
        )}/create-company`,
        values
      );
      console.log(response1.data.data);
      if (response1?.data?.success) {
        handleClose();
        getData();
      }
      alert(response1?.data?.message);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <Modal open={open} onClose={handleClose} sx={styles.modalStyle}>
      <Paper sx={styles.paperStyle}>
        <Typography variant="h6" sx={styles.titleStyle}>
          Add New Company
        </Typography>
        <form onSubmit={addCompanyFormik.handleSubmit}>
          <Box sx={styles.flexBox}>
            <Typography sx={{ fontWeight: 600, px: 2 }}>General</Typography>
            <Box sx={styles.flexBoxItem}>
              <InputBox
                label="Client Name"
                name="companyName"
                formik={addCompanyFormik}
                required={true}
              />
              <InputBox
                label="Number of Location"
                name="noOfLocation"
                formik={addCompanyFormik}
                type="number"
              />
              <InputBox
                label="Parent Client"
                name="parentCompanyId"
                formik={addCompanyFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <InputBox
                label="Industry"
                name="industry"
                formik={addCompanyFormik}
              />
              <InputBox
                label="Phone"
                name="phone"
                formik={addCompanyFormik}
                type="tel"
              />
              <InputBox
                label="Email Address"
                name="email"
                formik={addCompanyFormik}
                type="email"
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <InputBox
                label="Annual Revenue"
                name="annualRevenue"
                formik={addCompanyFormik}
                type="number"
              />
              <InputBox
                label="Employees"
                name="emplyyeesCount"
                formik={addCompanyFormik}
                type="number"
              />
              <InputBox
                label="Status"
                name="status"
                formik={addCompanyFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <InputBox label="SLA" name="SLA" formik={addCompanyFormik} />
              <InputBox
                label="SLA Serial Number"
                name="SLASerialNumber"
                formik={addCompanyFormik}
                type="number"
              />
              <InputBox
                label="SLA Expiration"
                name="SLAExpiration"
                formik={addCompanyFormik}
                type="number"
              />
            </Box>
          </Box>
          {/* Contact */}
          <Box sx={styles.flexBox}>
            <Typography sx={{ fontWeight: 600, px: 2 }}>
              Billing Address
            </Typography>

            <Box sx={styles.flexBoxItem}>
              <InputBox
                label="Address Line"
                name="billingAddress"
                formik={addCompanyFormik}
              />
              <InputBox
                label="City"
                name="billingCity"
                formik={addCompanyFormik}
              />
              <InputBox
                label="State"
                name="billingState"
                formik={addCompanyFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1, justifyContent: "left" }}>
              <InputBox
                label="Country"
                name="billingCountry"
                formik={addCompanyFormik}
              />
              {/* <InputBox label="Zip Code" name="billingZipCode" formik={addCompanyFormik} /> */}
            </Box>
          </Box>
          <Box sx={styles.flexBox}>
            <Typography sx={{ fontWeight: 600, px: 2 }}>
              Shipping Address
            </Typography>
            <Typography sx={{ display: "flex", alignItems: "center", ml: 1 }}>
              <Checkbox
                sx={{ color: "#00A398", "&.Mui-checked": { color: "#00A398" } }}
              />{" "}
              Same as Billing Address
            </Typography>
            <Box sx={styles.flexBoxItem}>
              <InputBox
                label="Address Line"
                name="shippingAddress"
                formik={addCompanyFormik}
              />
              <InputBox
                label="City"
                name="shippingCity"
                formik={addCompanyFormik}
              />
              <InputBox
                label="State"
                name="shippingState"
                formik={addCompanyFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1, justifyContent: "left" }}>
              <InputBox
                label="Country"
                name="shippingCountry"
                formik={addCompanyFormik}
              />
              {/* <InputBox label="Zip Code" name="shippingZipCode" formik={addCompanyFormik} /> */}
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
              Add Company
            </Button>
          </Box>
        </form>
      </Paper>
    </Modal>
  );
};

export default CompanyModal;
