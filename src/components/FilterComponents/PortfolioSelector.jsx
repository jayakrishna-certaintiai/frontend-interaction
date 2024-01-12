import React from "react";
import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

const styles = {
  label: {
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
    width: "240px",
    // marginLeft: "7px",
  },
};

const PortfolioSelector = ({ portfolio, handlePortfolioChange }) => (
  <>
    <InputLabel sx={{ ...styles.label }}>Portfolio</InputLabel>
    <FormControl variant="outlined" sx={styles.formControl}>
      <Select
        id="portfolio-select-outlined"
        value={portfolio}
        onChange={handlePortfolioChange}
        displayEmpty
        renderValue={
          portfolio !== ""
            ? undefined
            : () => (
                <span style={{ color: "#9F9F9F", fontSize: "13px" }}>
                  Select Portfolio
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
        <MenuItem value={"Rogers"}>Rogers</MenuItem>
      </Select>
    </FormControl>
  </>
);

export default PortfolioSelector;
