import React, { useState } from "react";
import {
  Drawer,
  Select,
  MenuItem,
  Slider,
  Button,
  FormControl,
  InputLabel,
  Typography,
  Box,
  OutlinedInput,
} from "@mui/material";

const drawerStyle = {
  borderRadius: "20px",
};

function FilterPanel({ handleClose, open }) {
  const [company, setCompany] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [accYear, setAccYear] = useState("");
  const [month, setMonth] = useState("");
  const [nonRnDHours, setNonRnDHours] = useState([0, 1000]);
  // ... other state initializations

  const handleCompanyChange = (event) => {
    setCompany(event.target.value);
  };

  const handlePortfolioChange = (event) => {
    setPortfolio(event.target.value);
  };

  const handleAccYearChange = (event) => {
    setAccYear(event.target.value);
  };

  // ... other handlers

  return (
    <Drawer anchor="right" open={open} onClose={handleClose} sx={drawerStyle}>
      <Typography sx={{ p: 1, borderBottom: "1px solid gray", mb: 2 }}>
        Project Filters
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <InputLabel sx={{ ml: 1 }}>Company</InputLabel>
        <FormControl
          variant="outlined"
          sx={{ m: 1, minWidth: 120, borderRadius: "20px" }}
        >
          <Select
            id="company-select-outlined"
            value={company}
            onChange={handleCompanyChange}
            displayEmpty
            renderValue={
              company !== ""
                ? undefined
                : () => <span style={{ color: "grey" }}>Select Company</span>
            }
            sx={{ borderRadius: "20px", paddingY: "4px" }}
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

        <InputLabel sx={{ ml: 1 }}>Portfolio</InputLabel>
        <FormControl
          variant="outlined"
          sx={{ m: 1, minWidth: 120, borderRadius: "20px" }}
        >
          <Select
            id="portfolio-select-outlined"
            value={portfolio}
            onChange={handlePortfolioChange}
            displayEmpty
            renderValue={
              portfolio !== ""
                ? undefined
                : () => <span style={{ color: "grey" }}>Select Portfolio</span>
            }
            sx={{ borderRadius: "20px", paddingY: "4px" }}
            MenuProps={{
              style: {
                marginLeft: "7px",
              },
            }}
          >
            <MenuItem value={"Rogers"}>Rogers</MenuItem>
          </Select>
        </FormControl>

        <InputLabel sx={{ ml: 1 }}>Accounting Year</InputLabel>
        <FormControl
          variant="outlined"
          sx={{ m: 1, minWidth: 120, borderRadius: "4px" }}
        >
          <Select
            id="accYear-select-outlined"
            value={accYear}
            onChange={handleAccYearChange}
            displayEmpty
            renderValue={
              accYear !== ""
                ? undefined
                : () => (
                    <span style={{ color: "grey" }}>
                      Select Accounting Year
                    </span>
                  )
            }
            sx={{ borderRadius: "20px", paddingY: "4px" }}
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
      </Box>
    </Drawer>
  );
}

export default FilterPanel;
