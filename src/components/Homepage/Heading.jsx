import React from "react";
import { Typography, Box } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

function Heading({ title }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #e0e0e0",
      }}
    >
      <Typography
        // variant="h6"
        component="div"
        sx={{
          padding: 1,
          fontSize: "17px",
          fontWeight: 600,
        }}
      >
        {title}
      </Typography>
      <OpenInNewIcon sx={{ mr: 1, fontSize: "20px", color: "#9F9F9F" }} />
    </Box>
  );
}

export default Heading;
