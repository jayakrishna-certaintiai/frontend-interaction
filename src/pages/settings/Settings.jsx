import { Box, Paper } from "@mui/material";
import React from "react";

function Settings() {
  return (
    <>
      <Box
        sx={{ display: "flex", width: "98%", mx: "auto", gap: "20px", mt: 3 }}
      >
        <Paper
          sx={{
            boxShadow: "0px 3px 6px #0000001F",
            display: "flex",
            // flex: 1,
            width: "23%",
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "hidden",
          }}
        ></Paper>
        <Paper
          sx={{
            boxShadow: "0px 3px 6px #0000001F",
            display: "flex",
            width: "77%",
            borderRadius: "20px",
            flexDirection: "column",
            height: "100vh",
            mb: 3,
            overflowY: "hidden", 
          }}
        ></Paper>
      </Box>
    </>
  );
}

export default Settings;
