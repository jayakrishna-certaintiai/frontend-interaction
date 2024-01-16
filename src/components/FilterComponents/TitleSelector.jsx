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

const TitleSelector = ({ title, handleTitleChange }) => (
  <>
    <InputLabel sx={{ ...styles.label}}>Title</InputLabel>
    <FormControl variant="outlined" sx={styles.formControl}>
      <Select
        id="accYear-select-outlined"
        value={title}
        onChange={handleTitleChange}
        displayEmpty
        renderValue={
            title !== undefined
            ? undefined
            : () => (
                <span style={{ color: "#9F9F9F", fontSize: "13px" }}>
                  Select Title
                </span>
              )
        }
        sx={styles.select}
      >
        <MenuItem value={"2022"}>Title 1</MenuItem>
        <MenuItem value={"2022"}>Title 2</MenuItem>
        <MenuItem value={"2022"}>Title 3</MenuItem>
      </Select>
    </FormControl>
  </>
);

export default TitleSelector;
