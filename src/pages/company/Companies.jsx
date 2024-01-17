import React, {useContext} from "react";
import Header from "../../components/Common/Header";
import Navbar from "../../components/Common/Navbar";
import FloatingNotifications from "../../components/Common/FloatingNotifications";
import { Box, Paper } from "@mui/material";
import BarChart from "../../components/Common/BarChart";
import CompanyTableStack from "../../components/Companies/CompanyTableStack";
import { NotificationContext } from "../../context/NotificationContext";

const chartPaperStyle = {
  flex: 1,
  borderRadius: "20px",
  height: "250px",
};

const layoutBoxStyle = {
  width: "95%",
  mx: "auto",
  display: "flex",
  mt: 3,
  gap: "20px",
};

const categories=["Apple","Burlington", "Mahindra", "Toyota", "MIcrosoft"]
const data = [50, 45, 33,76,63]

function Companies() {
  const { notifData, isNotificationVisible } = useContext(NotificationContext);

  return (
    <div>
      <Header />
      <Navbar />
      {isNotificationVisible && <FloatingNotifications tasks={notifData?.tasks}/>}
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"R&D Expense Cumulated (in $)"} data={data} categories={categories}/>
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"Upcoming Claims"} data={data} categories={categories}/>
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart title={"Uncertain R&D Hours"} data={data} categories={categories}/>
        </Paper>
      </Box>
      <Paper
        sx={{ width: "95%", mx: "auto", mt: 3, borderRadius: "25px", mb: 3 }}
      >
        <CompanyTableStack/>
      </Paper>
    </div>
  );
}

export default Companies;
