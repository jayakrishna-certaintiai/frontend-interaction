import React from "react";
import { Box, InputBase, InputLabel} from "@mui/material";
import LineChart from "../Common/LineChart";
import UpdationDetails from "../Common/UpdationDetails";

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

function Financial() {
  return (
    <>
      <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1 }}>
        <UpdationDetails />
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mt: 1,
            gap: 2,
          }}
        >
          <Box>
            <InputLabel sx={styles.label}>Total Budget</InputLabel>
            <InputBase type="text" sx={styles.inputBase} />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>Total Expenses Cumulated</InputLabel>
            <InputBase type="text" sx={styles.inputBase} />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>R&D Expenses Cumulated</InputLabel>
            <InputBase type="text" sx={styles.inputBase} />
          </Box>
        </Box>
        <LineChart />
      </Box>
    </>
  );
}

export default Financial;
