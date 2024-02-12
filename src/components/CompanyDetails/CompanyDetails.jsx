import React, { useContext, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Grid,
  InputBase,
  InputLabel,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import * as yup from "yup";
import axios from "axios";
import UpdationDetails from "../Common/UpdationDetails";
import { AuthContext } from "../../context/AuthProvider";
import { BaseURL } from "../../constants/Baseurl";
import InputBox from "../Common/InputBox";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";

const validationSchema = yup.object({
  companyName: yup
    .string("Enter your Company Name")
    .required("Company Name is required"),
  companyId: yup
    .string("Enter your Company Id")
    .required("Company Id is required"),
});

const styles = {
  upperBox: {
    display: "flex",
    justifyContent: "space-between",
    px: 2,
    py: 1,
    borderTop: "1px solid #E4E4E4",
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
  updateInfo: {
    color: "#9F9F9F",
    fontSize: "12px",
  },
  editButton: {
    borderRadius: "20px",
    backgroundColor: "#00A398",
    color: "white",
    textTransform: "capitalize",
    height: "30px",
    "&:hover": { backgroundColor: "#00A398" },
  },
  editIcon: {
    fontSize: "20px",
    mr: 1,
  },
};

function CompanyDetails({ data, latestUpdateTime, modifiedBy }) {
  const [editMode, setEditMode] = useState(false);
  const { authState } = useContext(AuthContext);
  const addCompanyFormik = useFormik({
    initialValues: {
      companyId: data?.companyId,
      parentCompanyId: data?.parentCompanyId,
      companyName: data?.companyName,
      billingAddress: data?.billingAddress,
      billingState: data?.billingState,
      billingCountry: data?.billingCountry,
      billingCity: data?.billingCity,
      shippingAddress: data?.shippingAddress,
      shippingCity: data?.shippingCity,
      shippingState: data?.shippingState,
      shippingCountry: data?.shippingCountry,
      industry: data?.industry,
      email: data?.email,
      phone: data?.phone,
      emplyyeesCount: data?.emplyyeesCount,
      status: data?.status,
      annualRevenue: data?.annualRevenue,
      SLA: data?.SLA,
      SLASerialNumber: data?.SLASerialNumber,
      SLAExpiration: data?.SLAExpiration,
      noOfLocation: data?.noOfLocation,
    },
    enableReinitialize: true,
    validationSchema: validationSchema,
    onSubmit: (values) => {
      EditCompany(values);
    },
  });

  const EditCompany = async (values) => {
    try {
      const response1 = await axios.put(
        `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/${data?.companyId}/edit-company`,
        values
      );
      console.log(response1.data.data);
      if (response1?.data?.success) {
        setEditMode(false);
      }
      alert(response1?.data?.message);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={addCompanyFormik.handleSubmit}>
      <Box sx={styles.upperBox}>
        <Box>
          <Typography sx={styles.updateInfo}>
            Updated {latestUpdateTime}
          </Typography>
          <Typography sx={styles.updateInfo}>
            Updated by: {modifiedBy}
          </Typography>
        </Box>
        {editMode ? (
          <div style={{ display: "flex", gap: "20px" }}>
            <Button
              variant="contained"
              sx={styles.editButton}
              onClick={() => setEditMode(false)}
            >
              Cancel
            </Button>
            <Button variant="contained" sx={styles.editButton} type="submit">
              Save Changes
            </Button>
          </div>
        ) : (
          <Button
            variant="contained"
            startIcon={<EditIcon sx={styles.editIcon} />}
            sx={styles.editButton}
            onClick={() => setEditMode(true)}
          >
            Edit
          </Button>
        )}
      </Box>
      <Box sx={styles.flexBox}>
        <Typography sx={{ fontWeight: 600, px: 2 }}>General</Typography>
        <Box sx={styles.flexBoxItem}>
          <InputBox
            label="Client Name"
            name="companyName"
            formik={addCompanyFormik}
            disabled={!editMode}
            required={true}
          />
          <InputBox
            label="Client ID"
            name="companyId"
            formik={addCompanyFormik}
            disabled={true}
            required={true}
          />
          <InputBox
            label="Parent Client"
            name="parentCompanyId"
            formik={addCompanyFormik}
            disabled={true}
          />
        </Box>
        <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
          <InputBox
            label="Industry"
            name="industry"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
          <InputBox
            label="Phone"
            name="phone"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
          <InputBox
            label="Email Address"
            name="email"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
        </Box>
        <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
          <InputBox
            label="Annual Revenue"
            name="annualRevenue"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
          <InputBox
            label="Employees"
            name="emplyyeesCount"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
          <InputBox
            label="Status"
            name="status"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
        </Box>
        <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
          <InputBox
            label="SLA"
            name="SLA"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
          <InputBox
            label="SLA Serial Number"
            name="SLASerialNumber"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
          <InputBox
            label="SLA Expiration"
            name="SLAExpiration"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
        </Box>
        <Box sx={{ ...styles.flexBoxItem, mb: 1 }}>
          <InputBox
            label="Number of Location"
            name="noOfLocation"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
        </Box>
      </Box>
      {/* Contact */}
      <Box sx={styles.flexBox}>
        <Typography sx={{ fontWeight: 600, px: 2 }}>Billing Address</Typography>

        <Box sx={styles.flexBoxItem}>
          <InputBox
            label="Address Line"
            name="billingAddress"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
          <InputBox
            label="City"
            name="billingCity"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
          <InputBox
            label="State"
            name="billingState"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
        </Box>
        <Box sx={{ ...styles.flexBoxItem, mb: 1, justifyContent: "left" }}>
          <InputBox
            label="Country"
            name="billingCountry"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
          {/* <InputBox label="Zip Code" name="billingZipCode" formik={addCompanyFormik}
          disabled={!editMode} /> */}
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
            disabled={!editMode}
          />
          <InputBox
            label="City"
            name="shippingCity"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
          <InputBox
            label="State"
            name="shippingState"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
        </Box>
        <Box sx={{ ...styles.flexBoxItem, mb: 1, justifyContent: "left" }}>
          <InputBox
            label="Country"
            name="shippingCountry"
            formik={addCompanyFormik}
            disabled={!editMode}
          />
          {/* <InputBox label="Zip Code" name="shippingZipCode" formik={addCompanyFormik}
          disabled={!editMode} /> */}
        </Box>
      </Box>
    </form>
  );
}

export default CompanyDetails;
