import React from 'react';
import { Box, Checkbox, Grid, InputBase, InputLabel, Typography } from '@mui/material';
import UpdationDetails from '../Common/UpdationDetails';

const styles = {
  mainBox: {
    borderTop: "1px solid #E4E4E4",
    p: 1,
  },
  label: {
    color: "#404040",
    fontSize: "13px",
    fontWeight: 500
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
  }
};

function CompanyDetails({ data }) {
  return (
    <>
      <Box sx={styles.mainBox}>
        <UpdationDetails />
      </Box>

      <Grid container spacing={2} sx={{px:2}}>
        {/* General Section */}
        <Grid item xs={12}>
          <Typography sx={{ fontWeight: 600 }}>General</Typography>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Company Name</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.companyName || ""} disabled />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Company ID</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.companyId || ""} disabled />
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Parent Company</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.parentCompanyId || ""} disabled />
        </Grid>

        {/* Industry, Phone, Email Address */}
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Industry</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.industry || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Phone</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.phone || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Email Address</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.email || ""} disabled/>
        </Grid>

        {/* Annual Revenue, Employees, Status */}
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Annual Revenue</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.annualRevenue || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Employees</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.emplyyeesCount || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Status</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.status || ""} disabled/>
        </Grid>

        {/* SLA, SLA Serial Number, SLA Expiration */}
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>SLA</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.SLA || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>SLA Serial Number</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.SLASerialNumber || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>SLA Expiration</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.SLAExpiration || ""} disabled/>
        </Grid>

        {/* Number of Location */}
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Number of Location</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.noOfLocation || ""} disabled/>
        </Grid>

        {/* Billing Address Section */}
        <Grid item xs={12}>
          <Typography sx={{ fontWeight: 600 }}>
            Billing Address
          </Typography>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Address Line</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.billingAddress || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>City</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.billingCity || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>State</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.billingState || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Country</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.billingCountry || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Zip Code</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.companyCode || ""} disabled/>
        </Grid>

        {/* Shipping Address Section */}
        <Grid item xs={12}>
          <Typography sx={{ fontWeight: 600 }}>
            Shipping Address
          </Typography>
          <Checkbox sx={{ color: "#00A398", "&.Mui-checked": { color: "#00A398" } }} /> Same as Billing Address
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Address Line</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.shippingAddress || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>City</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.shippingCity || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>State</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.shippingState || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Country</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.shippingCountry || ""} disabled/>
        </Grid>
        <Grid item xs={12} md={4} sx={styles.gridItem}>
          <InputLabel sx={styles.label}>Zip Code</InputLabel>
          <InputBase type="text" sx={styles.inputBase} value={data?.companyCode || ""} disabled/>
        </Grid>
      </Grid>
    </>
  )
}

export default CompanyDetails;
