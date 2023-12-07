import React from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { Box, Paper } from "@mui/material";
import BarChart from "../../components/Common/BarChart";
import CompanyTableStack from "../../components/Companies/CompanyTableStack";

const chartPaperStyle = {
  flex: 1,
  borderRadius: "20px",
  height: "250px",
};

const layoutBoxStyle = {
  width: "95%",
  mx: "auto",
  display: "flex",
  mt: 3,
  gap: "20px",
};

function Companies() {
  return (
    <div>
      <Header />
      <Navbar />
      <FloatingNotifications />
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"R&D Expense Cumulated (in $)"} />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"Upcoming Claims"} />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"Uncertain R&D Hours"} />
        </Paper>
      </Box>
      <Paper
        sx={{ width: "95%", mx: "auto", mt: 3, borderRadius: "25px", mb: 3 }}
      >
        <CompanyTableStack/>
      </Paper>
    </div>
  );
}

export default Companies;
