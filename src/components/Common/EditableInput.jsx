import React from "react";
import { Box, InputBase, InputLabel, Typography } from "@mui/material";

const styles = {
  inputBase: {
    borderRadius: "20px",
    height: "32px",
    border: "1px solid #E4E4E4",
    pl: 1,
    mb: 0.5,
  },
  label: {
    color: "#404040",
    fontSize: "14px",
  },
  boxStyle: { display: "flex", flexDirection: "column" },
};

function EditableInput({
  label,
  value,
  onChange,
  disabled,
  display,
  type = "text",
  errors,
  required = false,
}) {
  return (
    <Box sx={{ ...styles.boxStyle, display: display || "auto" }}>
      <InputLabel sx={styles.label}>
        {label}
        {required && <span style={{ color: "red" }}>*</span>}{" "}
      </InputLabel>
      <InputBase
        type={type}
        sx={styles.inputBase}
        value={value}
        disabled={disabled}
        onChange={onChange}
      />
      {errors && (
        <Typography sx={{ color: "red", fontSize: "13px" }}>
          {errors}
        </Typography>
      )}
    </Box>
  );
}

export default EditableInput;
