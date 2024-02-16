import React, { useState, useEffect } from "react";
import { Box, Paper } from "@mui/material";
import BarChart from "../../components/Common/BarChart";
import ProjectsTableStack from "../../components/Projects/ProjectsTableStack";
import axios from "axios";
import { BaseURL } from "../../constants/Baseurl";
import {
  DiffBwDays,
  createObjectFromArray,
} from "../../utils/helper/DiffBwDays";
import {
  getMonthYear,
  getTimeDifference,
} from "../../utils/helper/UpdateTimeDifference";
import DoubleBarChart from "../../components/Projects/DoubleBarChart";
import SingleBarChart from "../../components/Projects/SingleBarChart";

const chartPaperStyle = {
  p: 1,
  flex: 1,
  borderRadius: "20px",
  height: "300px",
  boxShadow: "0px 3px 6px #0000001F",
};

const layoutBoxStyle = {
  width: "98%",
  mx: "auto",
  display: "flex",
  mt: 2,
  gap: "20px",
};

function Projects() {
  const [data, setData] = useState(null);
  // const [kpiData, setKpiData] = useState(null);
  const [projectRnD, setProjectRnd] = useState(null);
  const [projectTtc, setProjectTtc] = useState(null);
  const [projectUnc, setProjectUnc] = useState(null);
  const [rndPercentages, setRndPercentages] = useState(null);
  const [ttc, setTtc] = useState(null);
  const [uncertainHours, setUncertainHours] = useState(null);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  const [labelObj, setLabelObj] = useState(null);

  const fetchProjectData = async () => {
    try {
      const response = await axios.get(
        `${BaseURL}/api/v1/projects/001/a0ds/get-projects`
      );
      setData(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };
  const fetchData = async () => {
    try {
      const response1 = await axios.get(
        `${BaseURL}/api/v1/projects/001/1/projects-kpi`
      );
      setProjectRnd(response1.data.data?.rndPercent?.projectName);
      setRndPercentages(response1.data.data?.rndPercent?.rndPercentage);
      setProjectTtc(response1.data.data?.ttc?.projectName);
      setTtc(response1.data.data?.ttc?.ttc);
      setProjectUnc(response1.data.data?.uncertainHours?.projectName);
      setUncertainHours(response1.data.data?.uncertainHours?.uncertainHours);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    fetchProjectData();
    fetchData();
  }, []);
  useEffect(() => {
    const timeDifference = getTimeDifference(data, "modifiedTime");
    setLatestUpdateTime(timeDifference);
  }, [data]);

  useEffect(() => {
    setLabelObj(
      createObjectFromArray(
        DiffBwDays(ttc),
        ttc?.map((item) => getMonthYear(item))
      )
    );
  }, [ttc]);

  const customLabel1 = {
    rotation: 0,
    format: "{text}%",
    overflow: "justify",
  };
  const customLabel2 = {
    rotation: 0,
    format: "{text}",
    overflow: "justify",
  };

  const customLabel3 = {
    rotation: 0,
    format: "{text}",
    overflow: "justify",
  };
  // console.log("ttc", ttc);
  return (
    <>
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          {/* <SingleBarChart title={"R&D Percentage out of Total Expense"} seriesTitle="Total Expense" /> */}
          <BarChart
            title={"R&D Percentage out of Total Expense"}
            categories={projectRnD}
            data={rndPercentages}
            dataType={"percentage"}
            customLabel={customLabel1}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          {/* <DoubleBarChart title={"Upcoming Project TTC"} /> */}
          <BarChart
            title={"R&D Expense by Projects(in $)"}
            categories={projectTtc}
            data={ttc}
            // labels={ttc?.map((item) => getMonthYear(item))}
            // dataType={"datetime"}
            customLabel={customLabel2}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Uncertain Hours by Projects"}
            categories={projectUnc}
            data={uncertainHours}
            customLabel={customLabel3}
          />
        </Paper>
      </Box>
      <Paper
        sx={{
          width: "98%",
          mx: "auto",
          mt: 2,
          borderRadius: "25px",
          mb: 3,
          boxShadow: "0px 3px 6px #0000001F",
        }}
      >
        <ProjectsTableStack
          data={data}
          getData={fetchProjectData}
          latestUpdateTime={latestUpdateTime?.difference}
        />
      </Paper>
    </>
  );
}

export default Projects;
