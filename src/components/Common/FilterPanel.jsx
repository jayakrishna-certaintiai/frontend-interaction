import React, { useState } from "react";
import {
  Drawer,
  InputLabel,
  Typography,
  Box,
} from "@mui/material";
import CompanySelector from "../FilterComponents/CompanySelector";
import PortfolioSelector from "../FilterComponents/PortfolioSelector";
import AccYearSelector from "../FilterComponents/AccYearSelector";
import SliderInput from "../FilterComponents/SliderInput";
import ActionButton from "../FilterComponents/ActionButton";

const styles = {
  drawerPaper: {
    "& .MuiDrawer-paper": {
      borderRadius: "20px 0px 0px 20px",
    },
  },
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
  valueBox: {
    borderRadius: "20px",
    border: "1px solid #E4E4E4",
    width: "84px",
    height: "30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#404040",
  },
  button: {
    width: "60px",
    height: "30px",
    borderRadius: "20px",
    textTransform: "capitalize",
    fontWeight: "500",
    fontSize: "13px",
    color: "white",
    marginRight: "8px",
  },
  title: {
    p: 1,
    borderBottom: "1px solid #E4E4E4",
    mb: 2,
    fontSize: "13px",
    fontWeight: "500",
  },
  valueBoxStyle: { display: "flex", mx: 1, justifyContent: "space-between", mb:2 },
};

function FilterPanel({ handleClose, open }) {
  const [company, setCompany] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [accYear, setAccYear] = useState("");
  const [rndValue, setRndValue] = useState([20, 37]);
  const [totalExpense, setTotalExpense] = useState([10, 87]);

  const handleChange = (event, newValue) => {
    setRndValue(newValue);
  };

  const handleTotalExpenseChange = (event, newValue) => {
    setTotalExpense(newValue);
  };

  const handleCompanyChange = (event) => {
    setCompany(event.target.value);
  };

  const handlePortfolioChange = (event) => {
    setPortfolio(event.target.value);
  };

  const handleAccYearChange = (event) => {
    setAccYear(event.target.value);
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={handleClose}
      sx={styles.drawerPaper}
    >
      <Typography sx={styles.title}>Project Filters</Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <CompanySelector
            company={company}
            handleCompanyChange={handleCompanyChange}
          />
          <PortfolioSelector
            portfolio={portfolio}
            handlePortfolioChange={handlePortfolioChange}
          />
          <AccYearSelector
            accYear={accYear}
            handleAccYearChange={handleAccYearChange}
          />

          <InputLabel sx={{ ...styles.label, mb: -1 }}>
            Total Expense
          </InputLabel>
          <SliderInput
            min={0}
            max={213}
            value={totalExpense}
            onChange={handleTotalExpenseChange}
          />
          <Box sx={{ display: "flex", mx: 1, justifyContent: "space-between" }}>
            <Box sx={styles.valueBox}>{totalExpense[0]}</Box>
            <Box sx={styles.valueBox}>{totalExpense[1]}</Box>
          </Box>

          <InputLabel sx={{ ...styles.label, mb: -1, mt: 0.5 }}>
            R&D Expense
          </InputLabel>
          <SliderInput
            min={11}
            max={213}
            value={rndValue}
            onChange={handleChange}
          />
          <Box sx={styles.valueBoxStyle}>
            <Box sx={styles.valueBox}>{rndValue[0]}</Box>
            <Box sx={styles.valueBox}>{rndValue[1]}</Box>
          </Box>
        </Box>

        <Box sx={styles.valueBoxStyle}>
          <Box sx={{ flex: 1 }}>
            <ActionButton label="Clear" color="#FD5707" />
          </Box>
          <Box
            sx={{
              flex: 2,
              display: "flex",
              justifyContent: "flex-end",
              gap: "10px",
            }}
          >
            <ActionButton label="Cancel" color="#9F9F9F" />
            <ActionButton label="Apply" color="#00A398" />
          </Box>
        </Box>
      </Box>
    </Drawer>
  );
}

export default FilterPanel;
