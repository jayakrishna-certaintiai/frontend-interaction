import React from "react";
import { Box, Button, InputBase, InputLabel, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import LineChart from "../Common/LineChart";

const styles = {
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
    },
    editIcon: {
      fontSize: "20px",
      mr: 1,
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
      mb: 1,
    },
  };
 
function Financial() {
  return (
    <>
      <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box>
            <Typography sx={styles.updateInfo}>
              Updated 3 minutes ago
            </Typography>
            <Typography sx={styles.updateInfo}>
              Updated by: Prabhu Balakrishnan
            </Typography>
          </Box>
          <Button
            variant="contained"
            sx={styles.editButton}
          >
            <EditIcon sx={styles.editIcon} />
            Edit
          </Button>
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
            <InputLabel sx={styles.label}>
              Total Budget
            </InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>
              Total Expenses Cumulated
            </InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
            />
          </Box>
          <Box>
            <InputLabel sx={styles.label}>
              R&D Expenses Cumulated
            </InputLabel>
            <InputBase
              type="text"
              sx={styles.inputBase}
            />
          </Box>
        </Box>
        <LineChart />
      </Box>
    </>
  );
}

export default Financial;
