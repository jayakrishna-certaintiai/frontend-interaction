import React from "react";
import UpdationDetails from "../Common/UpdationDetails";
import { Box, InputBase, InputLabel, Typography } from "@mui/material";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const styles = {
  label: {
    color: "#404040",
    fontSize: "14px",
  },
  inputBase: {
    borderRadius: "20px",
    height: "40px",
    border: "1px solid #E4E4E4",
    pl: 1,
    mb: 1,
  },
};

function Details() {
  return (
    <>
      <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1 }}>
        <UpdationDetails />
        <Typography sx={{ mt: 1, fontWeight: "600" }}>Basic</Typography>
        <Box sx={{ mt: 1, display: "flex", flexDirection: "column" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: 1,
              gap: 2,
            }}
          >
            <Box>
              <InputLabel sx={styles.label}>Project Name</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Project ID</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Source Project ID</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: 1,
              gap: 2,
            }}
          >
            <Box>
              <InputLabel sx={styles.label}>Company</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Project Manager</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Status</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: 1,
              gap: 2,
            }}
          >
            <Box>
              <InputLabel sx={styles.label}>Start Date</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>End Date</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
            <Box>
              <InputLabel sx={styles.label}>Accounting Year</InputLabel>
              <InputBase type="text" sx={styles.inputBase} />
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={{ border: "1px solid #E4E4E4", p: 1, display:"flex", alignItems:"center" }}>Additional Details <ExpandMoreIcon sx={{borderRadius:"50%", fontSize:"15px", backgroundColor:"#404040", color:"white", ml:1}}/> </Box>
    </>
  );
}

export default Details;
