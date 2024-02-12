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
  updateTimeDifference,
} from "../../utils/helper/UpdateTimeDifference";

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
  const [projectIds, setProjectIds] = useState(null);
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
      setProjectIds(response1.data.data?.map((item) => item?.projectId));
      setRndPercentages(
        response1.data.data?.map((item) => Number(item?.rndPercentage))
      );
      setTtc(response1.data.data?.map((item) => item?.ttc));
      setUncertainHours(
        response1.data.data?.map((item) => Number(item?.uncertainHours))
      );
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    fetchProjectData();
    fetchData();
  }, []);
  // console.log(projectIds, rndPercentages)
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
    formatter: function () {
      return labelObj?.[this.value];
    },
    overflow: "justify",
  };
  const customLabel3 = {
    rotation: 0,
    format: "{text}H",
    overflow: "justify",
  };

  return (
    <>
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"R&D Percentage out of Total Expense"}
            categories={projectIds}
            data={rndPercentages}
            dataType={"percentage"}
            customLabel={customLabel1}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Upcoming Project TTC"}
            categories={projectIds}
            data={DiffBwDays(ttc)}
            labels={ttc?.map((item) => getMonthYear(item))}
            dataType={"datetime"}
            customLabel={customLabel2}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Uncertain R&D Hours"}
            categories={projectIds}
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
