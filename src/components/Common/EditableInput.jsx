import React, { useState } from "react";
import {
  Box,
  InputBase,
  InputLabel,
  Tooltip,
  Typography,
  Select,
  MenuItem,
} from "@mui/material";

const styles = {
  inputBase: {
    border: "1px solid #E4E4E4",
    borderRadius: "20px",
    height: "32px",
    pl: 1,
    mb: 0.5,
    width: "200px",
    transition: "background-color 0.3s ease",
  },
  inputBaseHighlighted: {
    border: "1px solid #E4E4E4",
    backgroundColor: "#ffead4",
    "&:hover": {
      backgroundColor: "#ffead4",
    },
    "& .edit-icon": {
      opacity: 0,
      transition: "opacity 0.3s ease",
    },
    "&:hover .edit-icon": {
      opacity: 1,
    },
  },
  inputBase2: {
    borderRadius: "20px",
    height: "32px",
    mb: 0.5,
    width: "200px",
    transition: "background-color 0.3s ease",
  },
  inputBase2Highlighted: {
    border: "1px solid #E4E4E4",
    backgroundColor: "#ffead4",
    "&:hover": {
      backgroundColor: "transparent",
    },
    "& .edit-icon": {
      opacity: 0,
      transition: "opacity 0.3s ease",
    },
    "&:hover .edit-icon": {
      opacity: 1,
    },
  },
  label: {
    color: "#404040",
    fontSize: "14px",
  },
  boxStyle: { display: "flex", flexDirection: "column" },
  menuPaper: {
    maxHeight: "250px",
    width: "200px",
    overflow: "auto",
  },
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
  selectOptions = [],
}) {
  const [isHighlighted, setIsHighlighted] = useState(false);

  // Handle focus and blur to highlight the input
  const handleFocus = () => {
    setIsHighlighted(true);
  };

  const handleBlur = () => {
    setIsHighlighted(false);
  };

  const renderInput = () => {
    const inputStyles = isHighlighted
      ? styles.inputBaseHighlighted
      : styles.inputBase;

    const inputStyles2 = isHighlighted
      ? styles.inputBase2Highlighted
      : styles.inputBase2;

    if (type === "select") {
      return (
        <Select
          value={value}
          onChange={onChange}
          disabled={disabled}
          sx={inputStyles}
          displayEmpty
          MenuProps={{
            PaperProps: {
              sx: styles.menuPaper,
            },
          }}
          onFocus={handleFocus}
          onBlur={handleBlur}
        >
          <MenuItem disabled value={null || ""}>
            <span style={{ color: "#00A398" }}>Select {label}</span>
          </MenuItem>
          {selectOptions.map((option) => (
            <MenuItem key={option?.id} value={option?.id}>
              {option?.name}
            </MenuItem>
          ))}
        </Select>
      );
    } else {
      return (
        <InputBase
          type={type}
          sx={inputStyles}
          value={value}
          disabled={disabled}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      );
    }
  };

  return (
    <Box sx={{ ...styles.boxStyle, display: display || "auto" }}>
      <InputLabel sx={styles.label}>
        {label.length > 20 ? (
          <Tooltip title={label}>
            <span>{label.substring(0, 20)}...</span>
          </Tooltip>
        ) : (
          label
        )}
        {required && <span style={{ color: "red" }}>*</span>}
      </InputLabel>
      {renderInput()}
      {errors && (
        <Typography sx={{ color: "red", fontSize: "13px" }}>
          {errors}
        </Typography>
      )}
    </Box>
  );
}

export default EditableInput;
