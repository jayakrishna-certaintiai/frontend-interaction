import React, {useContext, useEffect, useState} from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { Box, Paper } from "@mui/material";
import BarChart from "../../components/Common/BarChart";
import CompanyTableStack from "../../components/Companies/CompanyTableStack";
import { NotificationContext } from "../../context/NotificationContext";
import { BaseURL } from "../../constants/Baseurl";
import axios from "axios";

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

const categories=["Apple","Burlington", "Mahindra", "Toyota", "MIcrosoft"]
const kpiData = [50, 45, 33,76,63]

function Companies() {
  const [data, setData] = useState(null);
  const { notifData, isNotificationVisible } = useContext(NotificationContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/company/001/get-company-list`
        );
        console.log(response.data.data);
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
      {isNotificationVisible && <FloatingNotifications tasks={notifData?.tasks}/>}
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"R&D Expense Cumulated (in $)"} data={kpiData} categories={categories}/>
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"Upcoming Claims"} data={kpiData} categories={categories}/>
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"Uncertain R&D Hours"} data={kpiData} categories={categories}/>
        </Paper>
      </Box>
      <Paper
        sx={{ width: "95%", mx: "auto", mt: 3, borderRadius: "25px", mb: 3 }}
      >
        <CompanyTableStack data={data}/>
      </Paper>
    </div>
  );
}

export default Companies;
