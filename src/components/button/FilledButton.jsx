import { Button } from "@mui/material";
import React from "react";

const FilledButton = ({ btnname, onClick, Icon, color = "#00A398" }) => {
  return (
    <Button
      variant="contained"
      sx={{
        bgcolor: color,
        borderRadius: "20px",
        py: 0.5,
        px: 1.5,
        textTransform: "none",
        "&:hover": { backgroundColor: color },
        fontSize: "0.82rem",
      }}
      startIcon={Icon}
      onClick={onClick}
    >
      {btnname}
    </Button>
  );
};

export default FilledButton;
