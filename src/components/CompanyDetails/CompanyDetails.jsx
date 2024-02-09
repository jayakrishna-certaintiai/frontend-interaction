import React, { useState } from "react";
import {
  Box,
  Checkbox,
  Grid,
  InputBase,
  InputLabel,
  Typography,
} from "@mui/material";
import UpdationDetails from "../Common/UpdationDetails";

const styles = {
  mainBox: {
    borderTop: "1px solid #E4E4E4",
    p: 1,
  },
  label: {
    color: "#404040",
    fontSize: "13px",
    fontWeight: 500,
  },
  inputBase: {
    borderRadius: "20px",
    height: "40px",
    border: "1px solid #E4E4E4",
    pl: 1,
    mb: 0.5,
  },
  gridItem: {
    mb: 1,
  },
};

function CompanyDetails({ data, latestUpdateTime }) {
  const [editMode, setEditMode] = useState(false);

  const handleEditClick = async () => {
    if (editMode) {
      setEditMode(false);
    } else {
      // Toggle the edit mode
      setEditMode(true);
    }
  };
  return (
    <>
      <Box sx={styles.mainBox}>
        <UpdationDetails edit={editMode} handleEditClick={handleEditClick} latestUpdateTime={latestUpdateTime}/>
      </Box>

      <Grid container spacing={2} sx={{ px: 2 }}>
        {/* General Section */}
        <Grid item xs={12}>
          <Typography sx={{ fontWeight: 600 }}>General</Typography>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Client Name</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.companyName || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Client ID</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.companyId || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Parent Client</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.parentCompanyId || ""}
            disabled={!editMode}
          />
        </Grid>

        {/* Industry, Phone, Email Address */}
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Industry</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.industry || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Phone</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.phone || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Email Address</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.email || ""}
            disabled={!editMode}
          />
        </Grid>

        {/* Annual Revenue, Employees, Status */}
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Annual Revenue</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.annualRevenue || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Employees</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.emplyyeesCount || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Status</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.status || ""}
            disabled={!editMode}
          />
        </Grid>

        {/* SLA, SLA Serial Number, SLA Expiration */}
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>SLA</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.SLA || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>SLA Serial Number</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.SLASerialNumber || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>SLA Expiration</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.SLAExpiration || ""}
            disabled={!editMode}
          />
        </Grid>

        {/* Number of Location */}
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Number of Location</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.noOfLocation || ""}
            disabled={!editMode}
          />
        </Grid>

        {/* Billing Address Section */}
        <Grid item xs={12}>
          <Typography sx={{ fontWeight: 600 }}>Billing Address</Typography>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Address Line</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.billingAddress || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>City</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.billingCity || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>State</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.billingState || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Country</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.billingCountry || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Zip Code</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.companyCode || ""}
            disabled={!editMode}
          />
        </Grid>

        {/* Shipping Address Section */}
        <Grid item xs={12}>
          <Typography sx={{ fontWeight: 600 }}>Shipping Address</Typography>
          <Checkbox
            sx={{ color: "#00A398", "&.Mui-checked": { color: "#00A398" } }}
          />{" "}
          Same as Billing Address
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Address Line</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.shippingAddress || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>City</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.shippingCity || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>State</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.shippingState || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Country</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.shippingCountry || ""}
            disabled={!editMode}
          />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Zip Code</InputLabel>
          <InputBase
            type="text"
            sx={styles.inputBase}
            value={data?.companyCode || ""}
            disabled={!editMode}
          />
        </Grid>
      </Grid>
    </>
  );
}

export default CompanyDetails;
