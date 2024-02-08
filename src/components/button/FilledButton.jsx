import { Button } from "@mui/material";
import React from "react";
import AddIcon from "@mui/icons-material/Add";

const FilledButton = ({ btnname, onClick, Icon = <AddIcon /> }) => {
  return (
    <Button
      variant="contained"
      sx={{
        bgcolor: "#00A398",
        borderRadius: "20px",
        py: 0.5,
        px: 1.5,
        textTransform: "none",
        "&:hover": { backgroundColor: "#00A398" },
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
