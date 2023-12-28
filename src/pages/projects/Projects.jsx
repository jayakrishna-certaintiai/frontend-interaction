import React, { useState, useEffect } from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { Box, Paper } from "@mui/material";
import BarChart from "../../components/Common/BarChart";
import ProjectsTableStack from "../../components/Projects/ProjectsTableStack";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";
import { DiffBwDays } from "../../utils/helper/DiffBwDays";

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

function Projects() {
  const [data, setData] = useState(null);
  // const [kpiData, setKpiData] = useState(null);
  const [projectIds, setProjectIds] = useState(null);
  const [rndPercentages, setRndPercentages] = useState(null);
  const [ttc, setTtc] = useState(null);
  const [uncertainHours, setUncertainHours] = useState(null);

  const convertDateToMonths = (dateString) => {
    const [year, month] = dateString.split("-").map(Number);
    console.log(year, month);
    return `${month}/${year}`;
  };

  // const obj = {
  //   "70" : "2023-11-20",
  //   "0" : "2023-09-10"
  // }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/projects/001/a0ds/get-projects`
        );
        // console.log(response.data.data);
        setData(response.data.data);

        const response1 = await axios.get(
          "http://34.132.79.126:8081/api/v1/projects/001/1/projects-kpi"
        );
        console.log(response1.data.data);
        // setKpiData(response1.data.data);
        setProjectIds(response1.data.data?.map((item) => item?.projectId));
        setRndPercentages(
          response1.data.data?.map((item) => Number(item?.rndPercentage))
        );
        console.log(response1.data.data?.map((item) => item?.ttc));
        setTtc(response1.data.data?.map((item) => item?.ttc));
        setUncertainHours(
          response1.data.data?.map((item) => Number(item?.uncertainHours))
        );
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    // console.log(convertDateToMonths(ttc[0]));
    console.log(ttc?.map((item) => convertDateToMonths(item)));
  }, [ttc]);


  return (
    <>
      <Header />
      <Navbar />
      <FloatingNotifications />
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"R&D Percentage out of Total Expense"}
            categories={projectIds}
            data={rndPercentages}
            dataType={"percentage"}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Upcoming Project TTC"}
            categories={projectIds}
            data={DiffBwDays(ttc)}
            labels={ttc?.map((item) => convertDateToMonths(item))}
            dataType={"datetime"}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Uncertain R&D Hours"}
            categories={projectIds}
            data={uncertainHours}
          />
        </Paper>
      </Box>
      <Paper
        sx={{ width: "95%", mx: "auto", mt: 3, borderRadius: "25px", mb: 3 }}
      >
        <ProjectsTableStack data={data} />
      </Paper>
    </>
  );
}

export default Projects;
