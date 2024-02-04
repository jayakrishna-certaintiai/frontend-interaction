import React from "react";
import { Box, InputBase, InputLabel } from "@mui/material";

const styles = {
  inputBase: {
    borderRadius: "20px",
    height: "40px",
    border: "1px solid #E4E4E4",
    pl: 1,
    mb: 0.5,
  },
  label: {
    color: "#404040",
    fontSize: "14px",
  },
  boxStyle: {display:"flex", flexDirection:"column"}
};

function EditableInput({ label, value, onChange, disabled, display }) {
  return (
    <Box sx={{ ...styles.boxStyle, display: display || 'auto' }}>
      <InputLabel sx={styles.label}>{label}</InputLabel>
      <InputBase
        type="text"
        sx={styles.inputBase}
        value={value}
        disabled={disabled}
        onChange={onChange}
      />
    </Box>
  );
}

export default EditableInput;
