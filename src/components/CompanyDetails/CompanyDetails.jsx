import { Box, Checkbox, InputBase, InputLabel, Typography } from '@mui/material';
import React from 'react'
import UpdationDetails from '../Common/UpdationDetails';

const styles = {
    mainBox: {
      borderTop: "1px solid #E4E4E4",
      p: 1,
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
  };

function CompanyDetails() {
  return (
    <>
     <Box sx={styles.mainBox}>
        <UpdationDetails />
      </Box>   

      <Box>
      <Box sx={styles.flexBox}>
          <Typography sx={{ fontWeight: 600, px: 2 }}>General</Typography>
          <Box sx={styles.flexBoxItem}>
            <Box>
              <InputLabel sx={styles.label}>Company Name</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Company ID</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Parent Company</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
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
          <Box sx={{ ...styles.flexBoxItem, mb: 1, justifyContent:"left" }}>
            <Box>
              <InputLabel sx={styles.label}>Country</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box sx={{ml:0.5}}>
              <InputLabel sx={styles.label}>Zip Code</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
        </Box>

        <Box sx={styles.flexBox}>
          <Typography sx={{ fontWeight: 600, px: 2 }}>
            Shipping Address
          </Typography>
          <Typography sx={{display:"flex", alignItems:"center", ml:1}}>
            <Checkbox sx={{color:"#00A398", "&.Mui-checked": { color: "#00A398" },}}/> Same as Billing Address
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
          <Box sx={{ ...styles.flexBoxItem, mb: 1, justifyContent:"left" }}>
            <Box>
              <InputLabel sx={styles.label}>Country</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box sx={{ml:0.5}}>
              <InputLabel sx={styles.label}>Zip Code</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  )
}

export default CompanyDetails