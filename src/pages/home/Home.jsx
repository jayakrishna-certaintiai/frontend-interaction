import { Box, Paper, Typography } from "@mui/material";
import React, { useContext, useEffect, useState } from "react";
import BarChart from "../../components/Common/BarChart";
import ActivitySection from "../../components/Homepage/ActivitySection";
import Alerts from "../../components/Homepage/AlertsSection";
// import News from "../../components/Homepage/News";
import axios from "axios";
import Notification from "../../components/Homepage/Notification";
import ResetPasswordModal from "../../components/Homepage/ResetPasswordModal";
import { BaseURL } from "../../constants/Baseurl";
import { AuthContext } from "../../context/AuthProvider";
import { NotificationContext } from "../../context/NotificationContext";

const paperContainerStyle = {
  width: "98%",
  mx: "auto",
  mt: 2,
  p: 2,
  borderRadius: "20px",
  boxShadow: "0px 3px 6px #0000001F",
};

const flexBoxStyle = {
  display: "flex",
  flexDirection: "row",
  alignItems: "baseline",
};

const greetingTextStyle = {
  color: "#FD5707",
  display: "inline-flex",
  fontSize: "22px",
  fontWeight: "500",
};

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

const newsPaperStyle = {
  height: "300px",
  overflow: "hidden",
  borderRadius: "20px",
  flex: 1,
  boxShadow: "0px 3px 6px #0000001F",
};

const subTextStyle = {
  color: "#404040",
  display: "inline-flex",
  fontSize: "18px",
  ml: 1,
};

function Home() {
  const { notifData, alerts } = useContext(NotificationContext);
  const { authState } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [companies, setCompanies] = useState(null);
  const [rndExpenses, setRndExpenses] = useState(null);
  const [projects, setProjects] = useState(null);
  const [uncertainHrs, setUncertainHrs] = useState(null);
  const [timesheets, setTimesheets] = useState(null);
  const [totalUncertainHrs, setTotalUncertainHrs] = useState(null);
  const [noteModal, setNoteModal] = useState(
    authState?.userInfo?.isPassResetRequired
  );

  const accessInfo = [
    {
      roleFeaturesId: "RF004",
      roleId: "9cb44d8b87134c838c865b7ead5c94ac",
      featureId: "F002",
      permissionId: "P002",
      status: 0,
      statusDate: "2024-03-03T00:00:00.000Z",
      createdBy: "Raunak",
      createdTime: "2024-03-03T00:00:00.000Z",
      modifiedBy: "Raunak",
      modifiedTime: "2024-03-03T00:00:00.000Z",
      sysModTime: "2024-03-03T00:00:00.000Z",
      featureName: "platformusersprovidingaccess",
      description: "desc",
      permissionName: "List view",
      role: "Consultant Admin",
    },
    {
      roleFeaturesId: "RF005",
      roleId: "9cb44d8b87134c838c865b7ead5c94ac",
      featureId: "F003",
      permissionId: "P001",
      status: 1,
      statusDate: "2024-03-03T00:00:00.000Z",
      createdBy: "Raunak",
      createdTime: "2024-03-03T00:00:00.000Z",
      modifiedBy: "Raunak",
      modifiedTime: "2024-03-03T00:00:00.000Z",
      sysModTime: "2024-03-03T00:00:00.000Z",
      featureName: "standarddasboard",
      description: "homepage",
      permissionName: "Search",
      role: "Consultant Admin",
    },
  ];

  useEffect(() => {
    console.log(authState);
  }, [authState]);

  const handleNoteModalClose = () => {
    setNoteModal(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response1 = await axios.get(
          `${BaseURL}/api/v1/home/${localStorage.getItem("userid")}/get-kpis`
        );
        setCompanies(response1.data.data?.rndPercent?.companyName);
        setRndExpenses(response1.data.data?.rndPercent?.percentageRnD);
        setProjects(response1.data.data?.hoursPercent?.projectName);
        setUncertainHrs(response1.data.data?.hoursPercent?.percentageRnDHour);
        setTimesheets(response1.data.data?.projectsClaim?.timesheets);
        setTotalUncertainHrs(
          response1.data.data?.projectsClaim?.totalUncertainHours
        );
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${BaseURL}/api/v1/interactions/${localStorage.getItem("userid")}/${
            authState?.userInfo?.companyId
          }/get-interactions`
        );
        // console.log(response.data.data);
        setData(response.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  const customLabel = {
    rotation: 0,
    format: "{text}",
    overflow: "justify",
  };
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
      <Paper sx={paperContainerStyle}>
        <Box sx={flexBoxStyle}>
          <Typography sx={greetingTextStyle}>{notifData?.message}</Typography>
          <Typography sx={subTextStyle}>
            Hope you are having a good day!
            {/* {data?.message} */}
          </Typography>
        </Box>
        <Notification tasks={alerts} />
      </Paper>
      <Box sx={layoutBoxStyle}>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"R&D Expense By Company (% of Total Expense)"}
            data={rndExpenses}
            categories={companies}
            redirect={false}
            customLabel={customLabel1}
            dataType={"percentage"}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Total Uncertain Hours By Project"}
            data={uncertainHrs}
            categories={projects}
            redirect={false}
            customLabel={customLabel}
          />
        </Paper>
        <Paper sx={chartPaperStyle}>
          <BarChart
            title={"Total Uncertain Hours By Timesheet (in hrs)"}
            data={totalUncertainHrs}
            categories={timesheets}
            redirect={false}
            customLabel={customLabel3}
          />
        </Paper>
      </Box>
      <Box sx={{ ...layoutBoxStyle, mb: 2 }}>
        <Paper sx={newsPaperStyle}>
          <ActivitySection data={data} />
        </Paper>
        <Paper sx={newsPaperStyle}>
          <Alerts data={alerts} />
        </Paper>
      </Box>
      {/* <Box sx={{ ...layoutBoxStyle, mb: 5 }}>
        <Paper sx={newsPaperStyle}>
          <News />
        </Paper>
      </Box> */}
      <ResetPasswordModal open={noteModal} handleClose={handleNoteModalClose} />
    </div>
  );
}

export default Home;
