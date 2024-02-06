import React, {useContext, useState, useEffect} from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import { Paper, Typography, Box } from "@mui/material";
import BarChart from "../../components/Common/BarChart";
import DonutChart from "../../components/Homepage/DonutChart";
import ActivitySection from "../../components/Homepage/ActivitySection";
import Alerts from "../../components/Homepage/Alerts";
// import News from "../../components/Homepage/News";
import Notification from "../../components/Homepage/Notification";
import { NotificationContext } from "../../context/NotificationContext";
import { BaseURL } from "../../constants/Baseurl";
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
  fontSize: "25px",
};

const subTextStyle = {
  color: "#404040",
  display: "inline-flex",
  fontSize: "18px",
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

  const { notifData } = useContext(NotificationContext);
  const [data, setData] = useState(null);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/interactions/001/1/get-interactions`
        );
        // console.log(response.data.data);
        setData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  return (
    <div>
      <Header />
      <Navbar />
      <Paper sx={paperContainerStyle}>
        <Box sx={flexBoxStyle}>
          <Typography sx={greetingTextStyle}>
            {/* Good Morning Prabhu! */}
            {notifData?.message}
          </Typography>
          <Typography sx={subTextStyle}>
            {/* Kickstart your day with these essentials awaiting your attention: */}
            {/* {data?.message} */}
          </Typography>
        </Box>
        <Notification tasks={notifData?.tasks}/>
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
          <ActivitySection data={data}/>
        </Paper>
        <Paper elevation={3} sx={newsPaperStyle}>
          <Alerts data={notifData?.tasks}/>
        </Paper>
      </Box>
      {/* <Box sx={{ ...layoutBoxStyle, mb: 5 }}>
        <Paper elevation={3} sx={newsPaperStyle}>
          <News />
        </Paper>
      </Box> */}
    </div>
  );
}

export default Home;
