import React, { useContext, useState, useEffect } from "react";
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
  const [companies, setCompanies] = useState(null);
  const [projects, setProjects] = useState(null);
  const [rndExpenses, setRndExpenses] = useState(null);
  const [uncertainHrs, setUncertainHrs] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      // Check if data is cached
      const cachedData = localStorage.getItem("homeData");
      if (cachedData) {
        const parsedData = JSON.parse(cachedData);
        setCompanies(parsedData.companies);
        setProjects(parsedData.projects);
        setRndExpenses(parsedData.rndExpenses);
        setUncertainHrs(parsedData.uncertainHrs);
      } else {
        try {
          const response1 = await axios.get(
            `${BaseURL}/api/v1/home/275f37fec11411eebf180242ac110002/get-kpis`
          );
          const companiesData = response1.data.data?.rndPercent?.map(
            (item) => item?.companyName
          );
          const rndExpensesData = response1.data.data?.rndPercent?.map((item) =>
            Number(item?.percentageRnD)
          );
          const projectsData = response1.data.data?.hoursPercent?.map(
            (item) => item?.projectName
          );
          const uncertainHrsData = response1.data.data?.hoursPercent?.map(
            (item) => Number(item?.percentageRnDHours)
          );

          setCompanies(companiesData);
          setRndExpenses(rndExpensesData);
          setProjects(projectsData);
          setUncertainHrs(uncertainHrsData);

          // Cache the fetched data
          localStorage.setItem(
            "homeData",
            JSON.stringify({
              companies: companiesData,
              rndExpenses: rndExpensesData,
              projects: projectsData,
              uncertainHrs: uncertainHrsData,
            })
          );
        } catch (error) {
          console.error(error);
        }
      }
    };

    fetchData();
  }, []);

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
        <Notification tasks={notifData?.tasks} />
      </Paper>
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"R&D Expense By Company (in %)"}
            data={rndExpenses}
            categories={companies}
            redirect={false}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Total Uncertain Hours By Project (in %)"}
            data={uncertainHrs}
            categories={projects}
            redirect={false}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <DonutChart title={"R&D Claims This Year"} />
        </Paper>
      </Box>
      <Box sx={layoutBoxStyle}>
        <Paper elevation={3} sx={newsPaperStyle}>
          <ActivitySection data={data} />
        </Paper>
        <Paper elevation={3} sx={newsPaperStyle}>
          <Alerts data={notifData?.tasks} />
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
