import { Box, Button, InputBase, InputLabel, Typography } from "@mui/material";
import React from "react";

const styles = {
  label: {
    color: "#404040",
    fontSize: "13px",
    fontWeight: "500",
  },
  inputBase: {
    borderRadius: "20px",
    height: "40px",
    border: "1px solid #E4E4E4",
    pl: 1,
    mb: 0.5,
    width: "100px",
  },
  buttonBox: {
    mt: 1,
    display: "flex",
    justifyContent: "flex-end",
    px: 2,
    mb: 2,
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
};

function Reconcile({data}) {
  return (
    <Box sx={{ borderTop: "1px solid #E4E4E4" }}>
      <Typography
        sx={{
          color: "#404040",
          fontSize: "13px",
          fontWeight: "500",
          ml: 3,
          mt: 1,
        }}
      >
        Distribute Uncertain Hours: <span style={{ color: "#FD5707" }}>{data}</span>
      </Typography>
      <Box
        sx={{ display: "flex", px: 3, mt: 1, justifyContent: "space-between" }}
      >
        <Box>
          <InputLabel sx={styles.label}>No. of R&D Hours</InputLabel>
          <InputBase type="text" sx={styles.inputBase} />
        </Box>
        <Box>
          <InputLabel sx={styles.label}>No. of Non R&D Hours</InputLabel>
          <InputBase type="text" sx={styles.inputBase} />
        </Box>
      </Box>
      <Box sx={{ px: 3, mt: 1 }}>
        <InputLabel sx={styles.label}>R&D Task Description</InputLabel>
        <textarea
          name="task-description"
          id="rnd-task-desc"
          rows="10"
          style={{
            border: "1px solid #E4E4E4",
            borderRadius: "20px",
            padding: "8px",
          }}
        ></textarea>
      </Box>
      <Box sx={styles.buttonBox}>
        <Button variant="contained" sx={styles.buttonStyle}>
          Cancel
        </Button>
        <Button variant="contained" sx={styles.uploadButtonStyle}>
          Reconcile
        </Button>
      </Box>
    </Box>
  );
}

export default Reconcile;
