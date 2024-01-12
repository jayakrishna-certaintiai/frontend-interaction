import React from "react";
import { Slider, FormControl } from "@mui/material";

function valuetext(value) {
  return `${value}`;
}

const styles = {
  slider: {
    color: "#b9e4c9",
    "& .MuiSlider-thumb": {
      height: "14px",
      width: "14px",
      backgroundColor: "#FFFFFF",
      border: "2px solid #00A398",
      "&:focus, &:hover, &.Mui-active": {
        boxShadow: "inherit",
      },
    },
    "& .MuiSlider-track": {
      height: "16px",
      borderRadius: "4px",
      backgroundColor: "#00A398",
    },
    "& .MuiSlider-rail": {
      height: "16px",
      borderRadius: "10px",
      opacity: 0.5,
      backgroundColor: "#E4E4E4",
    },
  },
};

const SliderInput = ({ min, max, value, onChange }) => (
  <FormControl sx={{ m: 1, minWidth: 120 }}>
    <Slider
      min={min}
      max={max}
      value={value}
      onChange={onChange}
      getAriaValueText={valuetext}
      sx={styles.slider}
    />
  </FormControl>
);

export default SliderInput;
