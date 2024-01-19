import React, { useContext, useEffect, useState } from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { Box, Paper } from "@mui/material";
import BarChart from "../../components/Common/BarChart";
import CompanyTableStack from "../../components/Companies/CompanyTableStack";
import { NotificationContext } from "../../context/NotificationContext";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";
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

const categories = ["Apple", "Burlington", "Mahindra", "Toyota", "MIcrosoft"];
const kpiData = [50, 45, 33, 76, 63];

function Companies() {
  const [data, setData] = useState(null);
  const [companies, setCompanies] = useState(null);
  const [rndExpenses, setRndExpenses] = useState(null);
  const [upcomingClaims, setUpcomingClaims] = useState(null);
  const [uncertainHrs, setUncertainHrs] = useState(null);
  const { notifData, isNotificationVisible } = useContext(NotificationContext);

  const convertDateToMonths = (dateString) => {
    const [year, month] = dateString.split("-").map(Number);
    // console.log(year, month);
    return `${month}/${year}`;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/company/001/get-company-list`
        );
        // console.log(response.data.data);
        setData(response.data.data);
        const response1 = await axios.get(
          `${BaseURL}/api/v1/company/001/1/get-company-kpi`
        );
        console.log(response1.data.data);
        setCompanies(response1.data.data?.map((item) => item?.companyName));
        setRndExpenses(
          response1.data.data?.map((item) =>
            Number(item?.rndExpensesCumulative)
          )
        );
        setUpcomingClaims(
          response1.data.data?.map((item) => item?.upcomingClaims)
        );
        setUncertainHrs(
          response1.data.data?.map((item) => Number(item?.uncertainRnDHours))
        );
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);
  // console.log(companies, rndExpenses, upcomingClaims, uncertainHrs)
  return (
    <div>
      <Header />
      <Navbar />
      {isNotificationVisible && (
        <FloatingNotifications tasks={notifData?.tasks} />
      )}
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"R&D Expense Cumulated (in $)"}
            data={rndExpenses}
            categories={companies}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Upcoming Claims"}
            data={DiffBwDays(upcomingClaims)}
            categories={companies}
            labels={upcomingClaims?.map((item) => convertDateToMonths(item))}
            dataType={"datetime"}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Uncertain R&D Hours"}
            data={uncertainHrs}
            categories={companies}
          />
        </Paper>
      </Box>
      <Paper
        sx={{ width: "95%", mx: "auto", mt: 3, borderRadius: "25px", mb: 3 }}
      >
        <CompanyTableStack data={data} />
      </Paper>
    </div>
  );
}

export default Companies;
