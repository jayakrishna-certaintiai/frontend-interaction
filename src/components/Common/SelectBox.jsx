import { Box, InputLabel, MenuItem, Select } from "@mui/material";
import * as React from "react";

const styles = {
  label: {
    color: "#404040",
    fontSize: "13px",
    fontWeight: "400",
  },
  boxStyle: { display: "flex", flexDirection: "column" },
  inputBase: {
    borderRadius: "20px",
    height: "32px",
    border: "1px solid #E4E4E4",
    pl: 1,
    mb: 0.5,
    width: "200px",
    "&: hover": {
      border: "none",
    },
  },
  menuPaper: {
    maxHeight: "250px",
    width: "200px",
    overflow: "auto",
  },
};

export default function SelectBox({
  label,
  selectOptions = [],
  name = "",
  formik,
  required = false,
}) {
  return (
    <Box sx={styles.boxStyle}>
      <InputLabel>
        {" "}
        <span style={styles.label}>{label}</span>
        {required && (
          <span style={{ ...styles.label, color: "#FD5707" }}>*</span>
        )}
      </InputLabel>
      <Select
        value={formik.values[name]}
        onChange={formik.handleChange}
        name={name}
        sx={{ ...styles.inputBase, width: "200px", border: "none" }}
        displayEmpty
        MenuProps={{
          PaperProps: {
            sx: styles.menuPaper,
          },
        }}
      >
        <MenuItem disabled value={null || ""}>
          <span style={{ color: "#00A398" }}>Select {label}</span>
        </MenuItem>
        {selectOptions?.map((option) => (
          <MenuItem key={option?.id} value={option?.id}>
            {option?.name}
          </MenuItem>
        ))}
      </Select>
      {formik.touched[name] && Boolean(formik.errors[name]) ? (
        <p style={{ color: "red" }}>
          {formik.touched[name] && formik.errors[name]}
        </p>
      ) : null}
    </Box>
  );
}
