import { Box, Paper } from "@mui/material";
import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import BarChart from "../../components/Common/BarChart";
import ProjectsTableStack from "../../components/Projects/ProjectsTableStack";
import { BaseURL } from "../../constants/Baseurl";
import { ProjectContext } from "../../context/ProjectContext";
import {
  DiffBwDays,
  createObjectFromArray,
} from "../../utils/helper/DiffBwDays";
import {
  getMonthYear,
  getTimeDifference,
} from "../../utils/helper/UpdateTimeDifference";
import { useHasAccessToFeature } from "../../utils/helper/HasAccessToFeature";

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
  const { projects, currentState } = useContext(ProjectContext);
  const [projectRnD, setProjectRnd] = useState(null);
  const [projectTtc, setProjectTtc] = useState(null);
  const [projectUnc, setProjectUnc] = useState(null);
  const [rndPercentages, setRndPercentages] = useState(null);
  const [ttc, setTtc] = useState(null);
  const [uncertainHours, setUncertainHours] = useState(null);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  const [labelObj, setLabelObj] = useState(null);
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  const fetchProjectKPIData = async () => {
    try {
      const response1 = await axios.get(
        `${BaseURL}/api/v1/projects/${localStorage.getItem(
          "userid"
        )}/1/projects-kpi`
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

  const fetchRecentlyViewedProjectsList = async () => {
    try {
      const response = await axios.get(
        `${BaseURL}/api/v1/recently-viewed/${localStorage.getItem(
          "userid"
        )}/get-recently-viewed?recentlyViewedFilters=projects`
      );
      setRecentlyViewed(response.data.data);
      console.log("recentlyViewed:", response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProjectKPIData();
  }, []);

  useEffect(() => {
    fetchRecentlyViewedProjectsList();
  }, [currentState]);

  useEffect(() => {
    const timeDifference = getTimeDifference(projects, "modifiedTime");
    setLatestUpdateTime(timeDifference);
  }, [projects]);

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
      {useHasAccessToFeature("F013", "P000000008") && (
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
            latestUpdateTime={latestUpdateTime?.difference}
            recentlyViewed={recentlyViewed}
          />
        </Paper>
      )}
    </>
  );
}

export default Projects;
