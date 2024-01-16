import { Box } from "@mui/material";
import React from "react";

function Highlights() {
  return (
    <>
      <Box sx={{ borderTop: "1px solid #E4E4E4", p: 1 }}>
        <Box
          sx={{
            mt: 2,
            borderRadius: "20px",
            border: "1px solid #E4E4E4",
            p: 1,
            height: "200px",
          }}
        >
          Graph 1
        </Box>
        <Box
          sx={{
            mt: 2,
            borderRadius: "20px",
            border: "1px solid #E4E4E4",
            p: 1,
            height: "200px",
          }}
        >
          Graph 2
        </Box>
        <Box
          sx={{
            mt: 2,
            borderRadius: "20px",
            border: "1px solid #E4E4E4",
            p: 1,
            height: "200px",
          }}
        >
          Graph 3
        </Box>
        <Box
          sx={{
            mt: 2,
            borderRadius: "20px",
            border: "1px solid #E4E4E4",
            p: 1,
            height: "200px",
          }}
        >
          Graph 4
        </Box>
      </Box>
    </>
  );
}

export default Highlights;
