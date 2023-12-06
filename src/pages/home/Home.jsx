import React from "react";
import Header from "../../components/Header";
import Navbar from "../../components/Navbar";
import { Paper, Typography, Box } from "@mui/material";
import Notification from "../../components/Notification";
import BarChart from "../../components/BarChart";
import DonutChart from "../../components/Homepage/DonutChart";
import Activity from "../../components/Homepage/Activity";
import Alerts from "../../components/Homepage/Alerts";
import News from "../../components/Homepage/News";

function Home() {
  
  return (
    <div>
      <Header />
      <Navbar />
      <Paper
        sx={{ width: "95%", mx: "auto", mt: 3, p: 2, borderRadius: "20px" }}
      >
        <Box display="flex" flexDirection="row" alignItems="center">
          <Typography
            color="#FD5707"
            sx={{ display: "inline-flex", fontSize: "33px" }}
          >
            Good Morning Prabhu!
          </Typography>
          <Typography
            color="#404040"
            sx={{ display: "inline-flex", fontSize: "25px" }}
          >
            Kickstart your day with these essentials awaiting your attention:
          </Typography>
        </Box>
        <Notification />
      </Paper>
      <Box
        sx={{ width: "95%", mx: "auto", display: "flex", mt: 3, gap: "20px" }}
      >
        <Paper sx={{ flex: 1, borderRadius: "20px", height: "250px" }}>
          <BarChart title={"R&D Expense By Company (in $)"} />
        </Paper>
        <Paper sx={{ flex: 1, borderRadius: "20px", height: "250px" }}>
          <BarChart title={"R&D Expense By Tax Consultant (in $)"} />
        </Paper>
        <Paper sx={{ flex: 1, borderRadius: "20px", height: "250px" }}>
          <DonutChart title={"R&D Claims This Year"} />
        </Paper>
      </Box>
      <Box
        sx={{ width: "95%", mx: "auto", display: "flex", mt: 3, gap: "20px" }}
      >
        <Paper
          elevation={3}
          sx={{
            height: "300px",
            overflow: "hidden",
            flex: 1,
            borderRadius: "20px",
          }}
        >
         <Activity/> 
        </Paper>
        <Paper
          elevation={3}
          sx={{
            height: "300px",
            overflow: "hidden",
            flex: 1,
            borderRadius: "20px",
          }}
        >
         <Alerts/>
        </Paper>
      </Box>
      <Box sx={{ width: "95%", mx: "auto", display: "flex", mt: 3, gap: "20px", mb:5 }}>
          <Paper elevation={3}
          sx={{
            height: "300px",
            overflow: "hidden",
            borderRadius: "20px",
          }}>
            <News/>
          </Paper>
      </Box>
    </div>
  );
}

export default Home;
