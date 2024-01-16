import React, { useState } from "react";
import { Drawer, InputLabel, Typography, Box } from "@mui/material";
import CompanySelector from "../FilterComponents/CompanySelector";
import PortfolioSelector from "../FilterComponents/PortfolioSelector";
import AccYearSelector from "../FilterComponents/AccYearSelector";
import SliderInput from "../FilterComponents/SliderInput";
import ActionButton from "../FilterComponents/ActionButton";
import TitleSelector from "../FilterComponents/TitleSelector";
import MonthSelector from "../FilterComponents/MonthSelector";

const styles = {
  drawerPaper: {
    "& .MuiDrawer-paper": {
      borderRadius: "20px 0px 0px 20px",
    },
  },
  label: {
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
    p: 2,
    borderBottom: "1px solid #E4E4E4",
    fontSize: "13px",
    fontWeight: "500",
    textTransform: "capitalize",
  },
  valueBoxStyle: { display: "flex", justifyContent: "space-between" },
};

function FilterPanel({ handleClose, open, page }) {
  const [company, setCompany] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [accYear, setAccYear] = useState("");
  const [title, setTitle] = useState("");
  const [month, setMonth] = useState("");
  const [rndValue, setRndValue] = useState([20, 37]);
  const [totalExpense, setTotalExpense] = useState([10, 87]);
  const [nonRndHours, setNonRndHours] = useState([0, 1000000]);
  const [rndHours, setRndHours] = useState([53, 524]);
  const [uncertainHours, setUncertainHours] = useState([11, 213]);
  const [reconciledHours, setReconciledHours] = useState([50, 150]);

  const handleRndExpenseChange = (event, newValue) => {
    setRndValue(newValue);
  };

  const handleTotalExpenseChange = (event, newValue) => {
    setTotalExpense(newValue);
  };

  const handleNonRndHoursChange = (event, newValue) => {
    setNonRndHours(newValue);
  };

  const handleRndHoursChange = (event, newValue) => {
    setRndHours(newValue);
  };

  const handleUncertainChange = (event, newValue) => {
    setUncertainHours(newValue);
  };

  const handleReconciledChange = (event, newValue) => {
    setReconciledHours(newValue);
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

  const handleTitleChange = (event) => {
    setTitle(event.target.value);
  };

  const handleMonthChange = (event) => {
    setMonth(event.target.value);
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={handleClose}
      sx={styles.drawerPaper}
    >
      <Typography sx={styles.title}>{page} Filters</Typography>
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
            p: 2,
          }}
        >
          <CompanySelector
            company={company}
            handleCompanyChange={handleCompanyChange}
          />
          {page === "project" && (
            <PortfolioSelector
              portfolio={portfolio}
              handlePortfolioChange={handlePortfolioChange}
            />
          )}
          {page === "project" && (
            <AccYearSelector
              accYear={accYear}
              handleAccYearChange={handleAccYearChange}
            />
          )}
          {page === "contact" && (
            <TitleSelector
              title={title}
              handleTitleChange={handleTitleChange}
            />
          )}
          {page === "timesheet" && (
            <MonthSelector
              month={month}
              handleMonthChange={handleMonthChange}
            />
          )}

          {page === "project" && (
            <>
              <InputLabel sx={{ ...styles.label, mb: -0.5 }}>
                Total Expense
              </InputLabel>
              <SliderInput
                min={0}
                max={213}
                value={totalExpense}
                onChange={handleTotalExpenseChange}
              />
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={styles.valueBox}>{totalExpense[0]}</Box>
                <Box sx={styles.valueBox}>{totalExpense[1]}</Box>
              </Box>

              <InputLabel sx={{ ...styles.label, mb: -0.5, mt: 0.5 }}>
                R&D Expense
              </InputLabel>
              <SliderInput
                min={11}
                max={213}
                value={rndValue}
                onChange={handleRndExpenseChange}
              />
              <Box sx={styles.valueBoxStyle}>
                <Box sx={styles.valueBox}>{rndValue[0]}</Box>
                <Box sx={styles.valueBox}>{rndValue[1]}</Box>
              </Box>
            </>
          )}

          {page==="timesheet" &&
            <>
              <InputLabel sx={{ ...styles.label, mb: -0.5 }}>
                Non R&D Hours
              </InputLabel>
              <SliderInput
                min={0}
                max={1000000}
                value={nonRndHours}
                onChange={handleNonRndHoursChange}
              />
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={styles.valueBox}>{nonRndHours[0]}</Box>
                <Box sx={styles.valueBox}>{nonRndHours[1]}</Box>
              </Box>

              <InputLabel sx={{ ...styles.label, mb: -0.5 }}>
                R&D Hours
              </InputLabel>
              <SliderInput
                min={0}
                max={1000}
                value={rndHours}
                onChange={handleRndHoursChange}
              />
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={styles.valueBox}>{rndHours[0]}</Box>
                <Box sx={styles.valueBox}>{rndHours[1]}</Box>
              </Box>

              <InputLabel sx={{ ...styles.label, mb: -0.5 }}>
                Uncertain Hours
              </InputLabel>
              <SliderInput
                min={0}
                max={500}
                value={uncertainHours}
                onChange={handleUncertainChange}
              />
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={styles.valueBox}>{uncertainHours[0]}</Box>
                <Box sx={styles.valueBox}>{uncertainHours[1]}</Box>
              </Box>

              <InputLabel sx={{ ...styles.label, mb: -0.5 }}>
                Reconciled Hours
              </InputLabel>
              <SliderInput
                min={0}
                max={250}
                value={reconciledHours}
                onChange={handleReconciledChange}
              />
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={styles.valueBox}>{reconciledHours[0]}</Box>
                <Box sx={styles.valueBox}>{reconciledHours[1]}</Box>
              </Box>
            </>
          }
        </Box>

        <Box sx={{ ...styles.valueBoxStyle, p: 2 }}>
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
