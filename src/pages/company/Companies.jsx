import React, { useContext, useEffect, useState } from "react";
import { Box, Paper } from "@mui/material";
import BarChart from "../../components/Common/BarChart";
import CompanyTableStack from "../../components/Companies/CompanyTableStack";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
import {
  DiffBwDays,
  createObjectFromArray,
} from "../../utils/helper/DiffBwDays";
import {
  getMonthYear,
  updateTimeDifference,
} from "../../utils/helper/UpdateTimeDifference";
import { AuthContext } from "../../context/AuthProvider";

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

function Companies() {
  const [data, setData] = useState(null);
  const [uncertainHrs, setUncertainHrs] = useState(null);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  const { authState } = useContext(AuthContext);
  const [companyData1, setCompanyData1] = useState(null);
  const [percentageRnd, setPercentageRnd] = useState(null);
  const [timesheets, setTimesheets] = useState(null);
  const [totalUncertainHrs, setTotalUncertainHrs] = useState(null);
  const [companyData2, setCompanyData2] = useState(null);

  const fetchComapnyData = async () => {
    // Check if data is cached

    try {
      // Fetch data since it's not cached
      const response = await axios.get(
        `${BaseURL}/api/v1/company/${localStorage.getItem(
          "userid"
        )}/get-company-list`
      );
      setData(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchData = async () => {
    // Check if data is cached

    try {
      const response1 = await axios.get(
        `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/${
          authState?.userInfo?.companyId
        }/get-company-kpi`
      );
      // console.log(response1.data.data)
      setCompanyData1(response1.data.data?.kpi1?.companyName);
      setPercentageRnd(response1.data.data?.kpi1?.percentageRnD);
      setCompanyData2(response1.data.data?.kpi2?.companyName);
      setUncertainHrs(response1.data.data?.kpi2?.uncertainHours);
      setTimesheets(response1.data.data?.kpi3?.timesheets);
      setTotalUncertainHrs(response1.data.data?.kpi3?.totalUncertainHours);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchComapnyData();
    fetchData();
  }, []);

  useEffect(() => {
    const timeDifference = updateTimeDifference(data, "createdTime");
    setLatestUpdateTime(timeDifference);
  }, [data]);

  const customLabel1 = {
    rotation: 0,
    format: "{text}%",
    overflow: "justify",
  };
  const customLabel3 = {
    rotation: 0,
    format: "{text}",
    overflow: "justify",
  };

  return (
    <div>
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"R&D Expense Cumulated (% of Total Expense)"}
            data={percentageRnd}
            categories={companyData1}
            customLabel={customLabel1}
            dataType={"percentage"}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Uncertain Hours by Company"}
            data={uncertainHrs}
            categories={companyData2}
            customLabel={customLabel3}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Uncertain Hours by Timesheet"}
            data={totalUncertainHrs}
            categories={timesheets}
            customLabel={customLabel3}
          />
        </Paper>
      </Box>
      <Paper
        sx={{ width: "98%", mx: "auto", mt: 2, borderRadius: "25px", mb: 3 }}
      >
        <CompanyTableStack
          data={data}
          getData={fetchComapnyData}
          latestUpdateTime={latestUpdateTime}
        />
      </Paper>
    </div>
  );
}

export default Companies;
