import React from "react";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

const styles = {
  label: {
    ml: 1,
    fontWeight: 500,
    color: "#404040",
    fontSize: "13px",
  },
  formControl: {
    m: 1,
    minWidth: 120,
    borderRadius: "20px",
  },
  select: {
    borderRadius: "20px",
    height: "30px",
    width: "240px",
    // marginLeft: "7px",
  },
};

const AccYearSelector = ({ accYear, handleAccYearChange }) => (
  <>
    <InputLabel sx={{ ...styles.label, mb: -0.5 }}>Accounting Year</InputLabel>
    <FormControl variant="outlined" sx={styles.formControl}>
      <Select
        id="accYear-select-outlined"
        value={accYear}
        onChange={handleAccYearChange}
        displayEmpty
        renderValue={
          accYear !== ""
            ? undefined
            : () => (
                <span style={{ color: "#9F9F9F", fontSize: "13px" }}>
                  Select Accounting Year
                </span>
              )
        }
        sx={styles.select}
        MenuProps={{
          style: {
            marginLeft: "7px",
          },
        }}
      >
        <MenuItem value={"2022"}>2022</MenuItem>
        <MenuItem value={"2022"}>2023</MenuItem>
        <MenuItem value={"2022"}>2024</MenuItem>
      </Select>
    </FormControl>
  </>
);

export default AccYearSelector;
