import React, {useState, useEffect} from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import { Paper, Typography, Box } from "@mui/material";
import BarChart from "../../components/Common/BarChart";
import DonutChart from "../../components/Homepage/DonutChart";
import Activity from "../../components/Homepage/Activity";
// import Alerts from "../../components/Homepage/Alerts";
// import News from "../../components/Homepage/News";
import Notification from "../../components/Homepage/Notification";
import axios from "axios";

const paperContainerStyle = {
  width: "95%",
  mx: "auto",
  mt: 3,
  p: 2,
  borderRadius: "20px",
};

const flexBoxStyle = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
};

const greetingTextStyle = {
  color: "#FD5707",
  display: "inline-flex",
  fontSize: "33px",
};

const subTextStyle = {
  color: "#404040",
  display: "inline-flex",
  fontSize: "25px",
};

const chartPaperStyle = {
  flex: 1,
  borderRadius: "20px",
  height: "300px",
};

const layoutBoxStyle = {
  width: "95%",
  mx: "auto",
  display: "flex",
  mt: 3,
  gap: "20px",
};

const newsPaperStyle = {
  height: "300px",
  overflow: "hidden",
  borderRadius: "20px",
  flex: 1,
};

function Home() {

  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "http://34.132.79.126:8081/api/v1/home/002/welcome-alerts"
        );
        // console.log(response.data.data);
        setData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  // console.log("data:", data)

  return (
    <div>
      <Header />
      <Navbar />
      <Paper sx={paperContainerStyle}>
        <Box sx={flexBoxStyle}>
          <Typography sx={greetingTextStyle}>
            {/* Good Morning Prabhu! */}
            {data?.message}
          </Typography>
          <Typography sx={subTextStyle}>
            {/* Kickstart your day with these essentials awaiting your attention: */}
            {/* {data?.message} */}
          </Typography>
        </Box>
        <Notification tasks={data?.tasks}/>
      </Paper>
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"R&D Expense By Company (in $)"} />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"R&D Expense By Tax Consultant (in $)"} />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <DonutChart title={"R&D Claims This Year"} />
        </Paper>
      </Box>
      <Box sx={layoutBoxStyle}>
        <Paper elevation={3} sx={newsPaperStyle}>
          <Activity />
        </Paper>
        <Paper elevation={3} sx={newsPaperStyle}>
          {/* <Alerts /> */}
        </Paper>
      </Box>
      <Box sx={{ ...layoutBoxStyle, mb: 5 }}>
        <Paper elevation={3} sx={newsPaperStyle}>
          {/* <News /> */}
        </Paper>
      </Box>
    </div>
  );
}

export default Home;
