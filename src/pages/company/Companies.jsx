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
  const [companies, setCompanies] = useState(null);
  const [rndExpenses, setRndExpenses] = useState(null);
  const [upcomingClaims, setUpcomingClaims] = useState(null);
  const [uncertainHrs, setUncertainHrs] = useState(null);
  const [latestUpdateTime, setLatestUpdateTime] = useState("Just now");
  const [labelObj, setLabelObj] = useState(null);
  const { authState } = useContext(AuthContext);
  const fetchComapnyData = async () => {
    // Check if data is cached

    try {
      // Fetch data since it's not cached
      const response = await axios.get(
        `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/get-company-list`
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
        `${BaseURL}/api/v1/company/${localStorage.getItem("userid")}/${authState?.userInfo?.companyId}/get-company-kpi`
      );
      const companiesData = response1.data.data?.map(
        (item) => item?.companyName
      );
      const rndExpensesData = response1.data.data?.map((item) =>
        Number(item?.rndExpensesCumulative)
      );
      const upcomingClaimsData = response1.data.data?.map(
        (item) => item?.upcomingClaims
      );
      const uncertainHrsData = response1.data.data?.map((item) =>
        Number(item?.uncertainRnDHours)
      );

      setCompanies(companiesData);
      setRndExpenses(rndExpensesData);
      setUpcomingClaims(upcomingClaimsData);
      setUncertainHrs(uncertainHrsData);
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

  useEffect(() => {
    setLabelObj(
      createObjectFromArray(
        DiffBwDays(upcomingClaims),
        upcomingClaims?.map((item) => getMonthYear(item))
      )
    );
  }, [upcomingClaims]);

  const customLabel1 = {
    rotation: 0,
    format: "{text}",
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
  // {
  //   rotation: 0,
  //   format:"{text}",
  //   formatter: function () {
  //     if (dataType === "percentage") {
  //       return this.value + "%";
  //     } else if (dataType === "datetime") {
  //       // console.log(this.value);
  //       return labelObj?.[this.value];
  //     } else {
  //       return this.value;
  //     }
  //   },
  //   overflow: "justify",
  // }

  return (
    <div>
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"R&D Expense Cumulated (in $)"}
            data={rndExpenses}
            categories={companies}
            customLabel={customLabel1}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Upcoming Claims"}
            data={DiffBwDays(upcomingClaims)}
            categories={companies}
            labels={upcomingClaims?.map((item) => getMonthYear(item))}
            dataType={"datetime"}
            customLabel={customLabel2}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Uncertain Hours"}
            data={uncertainHrs}
            categories={companies}
            customLabel={customLabel3}
          />
        </Paper>
      </Box>
      <Paper
        sx={{ width: "98%", mx: "auto", mt: 2, borderRadius: "25px", mb: 3 }}
      >
        <CompanyTableStack data={data} getData={fetchComapnyData} latestUpdateTime={latestUpdateTime} />
      </Paper>
    </div>
  );
}

export default Companies;
