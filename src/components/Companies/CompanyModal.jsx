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
import { default as React } from "react";
import * as yup from "yup";
import InputBox from "../Common/InputBox";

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

const CompanyModal = ({ open, handleClose }) => {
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
      annualRevenue: "",
      SLA: "",
      SLASerialNumber: "",
      SLAExpiration: "",
      noOfLocation: "",
    },

    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log(values);
    },
  });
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
                label="Client Name *"
                name="companyName"
                formik={addCompanyFormik}
              />
              <InputBox
                label="Client ID *"
                name="companyId"
                formik={addCompanyFormik}
              />
              <InputBox
                label="Parent Client"
                name="parentCompanyId"
                formik={addCompanyFormik}
              />
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <Box>
                <InputLabel sx={styles.label}>Industry</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>Phone</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>Email Address</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <Box>
                <InputLabel sx={styles.label}>Annual Revenue</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>Employees</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>Status</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <Box>
                <InputLabel sx={styles.label}>SLA</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>SLA Serial Number</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>SLA Expiration</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
              <Box>
                <InputLabel sx={styles.label}>Number of Location</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
            </Box>
          </Box>

          {/* Contact */}
          <Box sx={styles.flexBox}>
            <Typography sx={{ fontWeight: 600, px: 2 }}>
              Billing Address
            </Typography>

            <Box sx={styles.flexBoxItem}>
              <Box>
                <InputLabel sx={styles.label}>Address Line</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>City</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>State</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1, justifyContent: "left" }}>
              <Box>
                <InputLabel sx={styles.label}>Country</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box sx={{ ml: 0.5 }}>
                <InputLabel sx={styles.label}>Zip Code</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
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
              <Box>
                <InputLabel sx={styles.label}>Address Line</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>City</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box>
                <InputLabel sx={styles.label}>State</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
            </Box>
            <Box sx={{ ...styles.flexBoxItem, mb: 1, justifyContent: "left" }}>
              <Box>
                <InputLabel sx={styles.label}>Country</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
              <Box sx={{ ml: 0.5 }}>
                <InputLabel sx={styles.label}>Zip Code</InputLabel>
                <InputBase type="text" sx={styles.inputBase} />
              </Box>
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
