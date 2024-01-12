import React from "react";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

const styles = {
  label: {
    // ml: 1,
    fontWeight: 500,
    color: "#404040",
    fontSize: "13px",
  },
  formControl: {
    my: 1,
    minWidth: 120,
    borderRadius: "20px",
  },
  select: {
    borderRadius: "20px",
    height: "30px",
    width: "100%",
    // marginLeft: "7px",
  },
};

const CompanySelector = ({ company, handleCompanyChange }) => (
  <>
    <InputLabel sx={{ ...styles.label }}>Company</InputLabel>
    <FormControl variant="outlined" sx={styles.formControl}>
      <Select
        id="company-select-outlined"
        value={company}
        onChange={handleCompanyChange}
        displayEmpty
        renderValue={
          company !== ""
            ? undefined
            : () => (
                <span style={{ color: "#9F9F9F", fontSize: "13px" }}>
                  Select Company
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
        <MenuItem value={"Company1"}>Company 1</MenuItem>
        <MenuItem value={"Company2"}>Company 2</MenuItem>
        <MenuItem value={"Company3"}>Company 3</MenuItem>
      </Select>
    </FormControl>
  </>
);

export default CompanySelector;
